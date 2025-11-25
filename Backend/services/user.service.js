import UserModel from '../models/user.model.js'

export const createUser = async ({
    email,password
})=>{
    if(!email || !password ){
        throw new Error('Email and password are required');
    }

    const hashedpassword = await UserModel.hashpassword(password);
    const user = await UserModel.create({
        email,
        password:hashedpassword
    });

    return user;
}