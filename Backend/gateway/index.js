
import express from 'express';
import dotenv from 'dotenv';
import proxy from 'express-http-proxy';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import protect from './middleware/auth.middleware.js';
import { getCurrentUser } from './controller/user.controller.js';
import { proxywithHeader } from './utils/proxywthHeader.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT;

const corsOptions = {
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
};

// CORS MUST BE FIRST
app.use(cors(corsOptions));

// Common middleware
app.use(cookieParser());
//app.use(express.json());

// Auth service proxy
app.use('/api/auth', proxy(process.env.AUTH_SERVICE_URL));

// Chat service proxy

app.use('/api/chat', protect,proxywithHeader(process.env.CHAT_SERVICE_URL));

// Agent Service proxy

app.use("/api/agent", protect , proxy(process.env.AGENT_SERVICE_URL))

// Protected route
app.use('/api/me', protect, getCurrentUser);

// Health check
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the API Gateway!' });
});

app.listen(PORT, () => {
    console.log(`Gateway running on port ${PORT}`);
});
