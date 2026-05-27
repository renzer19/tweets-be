import { Request, Response } from "express"
import { userCollection } from "../repository/userRepository"
import jwt from "jsonwebtoken"

const JWT_SECRET = "secretkey"

export const getAllUser = async (req:Request, res:Response) => {
    const snapshot = await userCollection.get()
    const data = snapshot.docs.map(doc => doc.data())
    res.status(200).json({
        success : true,
        message : "Berhasil mendapatkan semua data user",
        data : data
    })
}

export const registerUser = async (req:Request, res:Response) => {
    const {name,email,password,age,role} = req.body
    if(!name || !email || !password){
        return res.status(400).json({
            success : false,
            message : "Nama, email, dan password harus diisi"
        })
    }
    const newUser = {
        name,
        email,
        password,
        age : age ?? null,
        role : role ?? 'users'
    }
    const docRef = await userCollection.add(newUser)
    const { password: _password, ...safeUser } = newUser
    res.status(201).json({
        success : true,
        message : "Berhasil membuat user baru",
        data : {id : docRef.id,...safeUser}
    })
}

export const UserLogin = async (req:Request, res:Response) => {

    const {email,password} = req.body
    if(!email || !password){
        return res.status(400).json({
            success : false,
            message : "Email dan password harus diisi"
        })
    }
    const snapshot = await userCollection.where("email","==",email).where("password","==",password).get()
    if(snapshot.empty){
        return res.status(401).json({
            success : false,
            message : "Email atau password salah"
        })
    }

    const userDoc = snapshot.docs[0]
    const userData = userDoc.data()
    const { password: _password, ...safeUser } = userData

    res.status(200).json({
        success : true,
        message : "Login berhasil",
        data : {id : userDoc.id,...safeUser}
    })
}

export const logOutUser = async (req:Request, res:Response) => {
    res.status(200).json({
        success : true,
        message : "Logout berhasil"
    })
}