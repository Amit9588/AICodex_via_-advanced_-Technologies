import {getAuth} from 'firebase-admin/auth';
import  {app} from '../config/firebase.js';
import User from '../models/user.model.js';
//import {createconnection}  from 'mongoose';
import redisclient from '../../../shared/redis/redis.js';

export const  login = async (req, res) => {
    try{
        const {token} = req.body;
        const decoded  = getAuth(app).verifyIdToken(token);
        const   user = await User.findone({
            firebaseId: decoded.uid
        })

        if(!user){
            user = await User.create({
                firebaseId: decoded.uid,
                email: decoded.email,
                name: decoded.name,
                avatar: decoded.picture
            })
        }

        const sessionId = crypto.randomUUID();
        await redisclient.set(`session:${sessionId}`, JSON.stringify({
            userId: user._id,
            name: user.name,
            email: user.email,
            avatar: user.avatar
        }), 'EX', 60 * 60 * 24 * 7);

        res.cookie('sessionId', sessionId, {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            maxAge: 1000 * 60 * 60 * 24 * 7
        }); 

        return res.status(200).json({message: 'Login successful', user});

    }catch (error) {
        return res.status(500).json({message: 'Internal server error', error: error.message});
    }
}


export const logout = async (req, res) => {
    try{
        const sessionId = req.cookies.sessionId;
        if(!sessionId){
            return res.status(400).json({message: 'No session found'});
        }

        await redisclient.del(`session:${sessionId}`);
        res.clearCookie('sessionId');
        return res.status(200).json({message: 'Logout successful'});

    }catch (error) {
        return res.status(500).json({message: 'Internal server error', error: error.message});
    }
}