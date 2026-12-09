import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import connectDB from './config/db.js';
import router from './routes/auth.routes.js';
 
const app = express();
const PORT = process.env.PORT ;

app.use(express.json());
app.use('/', router);



app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Auth Service!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    connectDB();
})


