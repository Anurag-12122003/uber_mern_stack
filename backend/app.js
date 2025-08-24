const dotenv=require('dotenv');
dotenv.config();
const cors=require('cors');
const express=require('express');
const app = express();
const userRouter = require('./routes/user.routes');
const cokkies=require('cookie-parser')
const cntdb=require('./db/db');
const captainRoutes = require('./routes/captian.route');

cntdb();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cokkies());

app.get('/',(req,res) => {
    res.send('hello world');
});
app.use('/users',userRouter);
app.use('/captains', captainRoutes);
module.exports =app;