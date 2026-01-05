# DevTinder API Documentation

 
## authRouter 
POST /signIn
POST /login
POST /logout


## profileRouter
GET /profile/view
PATCH /profile/edit
DELETE /profile/delete
PATCH /profile/password


## requestRouter
POST /request/send/intrested/:userId
POST /request/send/ignore/:userId
POST /request/review/accept/:userId
POST /request/review/reject/:userId  


## userRouter
GET /user/requests/received
GET /user/connections
GET /user/feed
