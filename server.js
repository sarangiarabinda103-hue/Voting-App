const express = require('express')
const app = express()
require('dotenv').config();
const connectDB = require ('./db')
const router = require('./routes/userRoutes')

const PORT = process.env.PORT || 4000;

const bodyParser = require('body-parser');
app.use(bodyParser.json());

const userRoutes = require ('./routes/userRoutes')
app.use('/user',userRoutes );




connectDB();



app.listen(PORT, () => {
    console.log('Server is running on port 4000')
})