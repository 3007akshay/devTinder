const express = require("express");

const userRouter = express.Router();
const { userAuth } = require("../middlewares/auth");
const ConnectionRequestModel = require("../models/connectionRequest");
const User = require("../models/user");

userRouter.get("/user/requests/received", userAuth, async (req, res) => {
    try {
        const loggedInUser = req.user;

        const connectionRequests = await ConnectionRequestModel.find({
            toUserId: loggedInUser._id,
            status: "interested"
        }).populate("fromUserId", "firstName lastName");


        res.json({
            message: "Connection requests received",
            data: connectionRequests
        })
    }

    catch (err) {
        res.status(400).send("ERROR: " + err.message);
    }


})


userRouter.get("/user/connections", userAuth, async (req, res) => {
    try {
        const loggedInUser = req.user;
        const connectionRequests = await ConnectionRequestModel.find({
            $or: [
                { fromUserId: loggedInUser._id, status: "accepted" },
                { toUserId: loggedInUser._id, status: "accepted" }
            ]
        }).populate("fromUserId", "firstName lastName").populate("toUserId", "firstName lastName");

        const data = connectionRequests.map((row) => {
            if (row.fromUserId._id.toString() === loggedInUser._id.toString()) {
                return row.toUserId;
            }
            return row.fromUserId;
        })

        res.json({
            data
        })

    } catch (err) {
        res.status(404).send("ERROR: " + err.message);
    }
})


userRouter.get("/feed", userAuth, async (req, res) => {
    try {
        const loggedInUser = req.user;

        const page = parseInt(req.query.page) || 1;
        let limit = parseInt(req.query.limit) || 10;
        limit = limit > 50 ? 50 : limit;

        const skip = (page - 1) * limit;

        const connectionRequests = await ConnectionRequestModel.find({
            $or: [
                { fromUserId: loggedInUser._id },
                { toUserId: loggedInUser._id }
            ]
        }).select("fromUserId toUserId");

        const hideuserFromFeed = new Set();

        connectionRequests.forEach((req) => {
            hideuserFromFeed.add(req.fromUserId.toString())
            hideuserFromFeed.add(req.toUserId.toString())
        })

        const users = await User.find({
            $and: [
                { _id: { $nin: Array.from(hideuserFromFeed) } }, // $nin means not in , in this nin means not in array set of hideuserFromFeed
                { _id: { $ne: loggedInUser._id } } // $ne means not equal
            ]

        }).skip(skip).limit(limit);

        res.json({
            message: "Users fetched successfully",
            data: users,
            page,
            limit,
            totalUsers: users.length
        })
    }
    catch (err) {
        res.status(400).send("ERROR: " + err.message);
    }
})

module.exports = userRouter; 