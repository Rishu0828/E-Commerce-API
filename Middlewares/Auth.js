import jwt from 'jsonwebtoken';
import {User} from '../models/User.js';

export const isAuthenticated = async (req, res, next) => {
try{
    const token = req.header('Auth');

    if(!token){
        return res.status(401).json({message: "Access Denied. Login First..!", success: false});
    }

    const verified = jwt.verify(token, process.env.JWT_SECRET);

    if(!verified){
        return res.status(401).json({message: "Token Verification Failed. Authorization Denied", success: false});
    }

    const id = verified.user_Id;


    let user = await User.findById(id);

    if(!user){
        return res.status(404).json({message: "User Not Found in Authentecation", success: false});
    }

    req.user = user;
    next();

} catch(error){
    res.status(500).json({message: "Authentication Error", success: false});
}
};