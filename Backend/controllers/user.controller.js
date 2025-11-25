import UserModel from '../models/user.model.js';
import * as userService from '../services/user.service.js'
import { validationResult } from 'express-validator';

// first task its validate the data that is coming here using express-validator

export const createUserController = async (req,res) => {
    const errors = validationResult(req);

    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()}) // ✅ 400 for validation errors
    }

    try{
        const user = await userService.createUser(req.body);
        const token = await user.generateJWT();
        res.status(201).json({user,token});
    }catch(error){
        res.status(500).send(error.message); // ✅ 500 for server errors
    }
}

export const loginController = async (req,res)=>{
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()}) // ✅ 400 for validation errors
    }

    try{
        const {email,password} = req.body;
        const user = await UserModel.findOne({email});
        if(!user){
            return res.status(401).json({errors:'invalid credentials'})
        }

        const isMatch = await user.isValidpassword(password);

        if(!isMatch){
            return res.status(401).json({errors:'invalid credentials'})
        }

        const token = await generateJWT();

        res.status(200).json({user,token});
    }catch(error){
        res.status(500).send(error.message); // ✅ 500 for server errors
    }
}
