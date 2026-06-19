const express = require('express');
const connectDB = require('./config/db')
const app = express()
const port = 3000
const { CreateUser, DeleteOneUser, FindAllUser, FindOneUser, UpdateUser,DeleteOneUserPost } = require('./controller/userController')
connectDB()
app.use(express.json());
app.post('/create',CreateUser)
app.get('/update/:name', UpdateUser)
app.post('/delete', DeleteOneUserPost)
app.get('/delete', DeleteOneUser)
app.get('/find', FindAllUser)
app.get('/findone', FindOneUser)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})