import Router  from "express";
import { getAllUser, logOutUser, registerUser, UserLogin } from "../controllers/usersController";

const UserRoute = Router()

UserRoute.get("/",getAllUser)
UserRoute.post("/register",registerUser)
UserRoute.post("/login",UserLogin)
UserRoute.post("/logout",logOutUser)
export default UserRoute