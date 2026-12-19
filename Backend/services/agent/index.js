import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import connectDB from './config/db.js';
 
const PORT = process.env.PORT ;
const app = express();

app.use(express.json());




app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Agent Service!' });
});

app.listen(PORT, () => {
    console.log(` Agent Server is running on port ${PORT}`);
    connectDB();
})


