import User from "../models/user.model.js";
import bcrypt from "bcrypt"

export const createUser = async (req, res,next) =>{
    const {name, email, age, password} = req.body;
    try{
        const hashPass = await bcrypt.hash(password,10)
        const user = await User.create({
        name,
        email,
        age,
        password:hashPass
    })
    res.status(201).json({
        success:true,
        message:"User created successfully ✅",
        user
    })

    }catch(error){
        next(error)
    }
}

export const getUser = async (req, res, next) =>{

try{
const user = await User.find()

    res.status(200).json({
        success:true,
        message:"User found successfully ✅",
        user
    })

}catch(error){
     next(error)
}
}

export const getUserById = async (req, res ,next) =>{
    const {id} = req.params;
    try{
   const user = await User.findById(id)
   if(!user){
    return res.status(404).json({
        success:false,
        message:"User not found ❌"
    });
   }
   res.status(200).json({
        success:true,
        message:"User found successfully ✅",
        user
    })
    }catch(error){
        next(error)
    }
}

export const updateUser = async (req,res, next) =>{
    const {id} = req.params;
    const {name, email, age} = req.body;
    try{
    const user = await User.findByIdAndUpdate(id,{name,email,age},{returnDocument: 'after', runValidators:true})

    if(!user){
        return res.status(404).json({
            success:false,
            message:"User not found"
        })
    }

    res.status(200).json({
        success:true,   
        message:"User updated successfully ✅",
        user
    })

    }catch(error){
        next(error)
    }
}

export const deleteUser = async (req,res, next) =>{
    const {id} = req.params;
    try{
        const user = await User.findByIdAndDelete(id);
        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            })
        }

        return res.status(200).json({
            success:true,
            message:"User deleted successfully ✅",
            user
        })

    }catch(error){
        next(error)
    }
}