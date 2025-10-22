import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import User from './models/User.js';
import mongoose from 'mongoose';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000

app.use(cors());
app.use(bodyParser.json());

// MONGODB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('O bhia ho gya ha connect mongoDB'))
.catch(err => console.log('o yar nhi howa connect :', err))


// Routing Signup
app.post('/signup', async(req ,res) => {
    try {
      const {email, name, password} = req.body;
      const newUser = new User ({email, name, password});
      await newUser.save();
      res.json({message: 'User Connect SuccessFul'})
    } catch (error) {
       res.status(500).json({message: 'User already exist'})
    }
});


app.listen(PORT, () => console.log(`MongoDB Connected Now ${PORT}`))
