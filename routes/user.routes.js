import express from "express";
import { createUser, deleteUser, getUser, getUserById , updateUser } from "../controllers/user.controller.js";

const userRouter = express.Router();

userRouter.post("/createuser",createUser);
userRouter.get("/getusers",getUser);
userRouter.get("/getuser/:id",getUserById);
userRouter.patch("/updateuser/:id",updateUser);
userRouter.delete("/deleteuser/:id",deleteUser)
export default userRouter;