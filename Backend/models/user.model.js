import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        minLength:[6,'Email must be of Atleast 6 character'],
        maxLength:[30,'Email must not be longer than 30 character']
    },
    password:{
        type:String,
        select:false // this allow not sending password to frontend 
    }
})

userSchema.statics.hashpassword = async function (password) {
    return await bcrypt.hash(password,10);
}

userSchema.methods.isValidpassword = async function (password) {
    return await bcrypt.compare(password,this.password);
}

userSchema.methods.generateJWT = async function(){
    return jwt.sign({email:this.email},process.env.JWT_SECRET);
}

const User = mongoose.model('user',userSchema);

export default User;