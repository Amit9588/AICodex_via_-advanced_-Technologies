import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import connectDB from './config/db.js';
import router from './routes/chat.routes.js';
 
const PORT = process.env.PORT ;
const app = express();

app.use(express.json());

app.use("/", router )



app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Chat Service!' });
});

app.listen(PORT, () => {
    console.log(` Chat Server is running on port ${PORT}`);
    connectDB();
})


