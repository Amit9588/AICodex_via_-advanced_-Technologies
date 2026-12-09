import express from 'express';
import dotenv from 'dotenv';
import proxy from 'express-http-proxy';
import cors from 'cors';
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

app.use('/auth', proxy(process.env.AUTH_SERVICE_URL));
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }));


app.use(cookieParser());

app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the API Gateway!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})


