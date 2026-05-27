import { Request, Response } from "express"
import { auth, firestore } from "firebase-admin"
import { AuthenticatedRequest } from "../middleware/authMiddleware"
import { Tweet, TweetsCollection } from "../repository/tweetsRepository"
import { userCollection } from "../repository/userRepository"
import db from "../config/db"

export const getAllTweets = async (req: Request, res: Response) => {
    try{
        const snapshot = await TweetsCollection.get()
        
        if(snapshot.empty){
            res.status(404).json({
                success : false,
                message : "Data tidak ditemukan"
            })
            return
        }
        const list: any[] = []
        
        for(const element of snapshot.docs){
            const tweet = element.data()
            const authorDoc = await userCollection.doc(tweet.authorId).get()
            const authorData = authorDoc.data()
            list.push({
                id : element.id,
                author : authorData?.name || "Unknown User",
                ...tweet
            })
        }
        
        res.status(200).json({
            success : true,
            message : "Data berhasil ditemukan",
            data : list
        })
    }catch(error:any){
        res.status(500).json({
            success : false,
            message : `Error ${error.message}`
        })
    }
}

export const createTweet = async (req: AuthenticatedRequest, res: Response) => {
    try{
        const { content } = req.body as { content?: string }

        if(!req.user){
            return res.status(401).json({
                success : false,
                message : "Unauthorized"
            })
        }

        if(!content){
            return res.status(400).json({
                success : false,
                message : "Content wajib diisi"
            })
        }

        const data: Tweet = {
            content,
            authorId: req.user.id,
            createdAt : firestore.Timestamp.now(),
            likes: 0
        }

        const result = await TweetsCollection.add(data)
        return res.status(201).json({
            success : true,
            message : "Berhasil menambahkan tweet baru",
            data : {id:result.id, ...data}
        })
    }catch(error:any){
        res.status(500).json({
            success : false,
            message : `Error ${error.message}`
        })
    }
}

export const likeTweet = async (req: Request, res: Response) => {
    try{
        const id = req.params.id as string
        const docRef = TweetsCollection.doc(id)
        const doc = await docRef.get()
        if(!doc.exists){
            return res.status(404).json({
                success : false,
                message : `Data dengan id ${id} tidak ditemukan`
            })
        }
        const data = doc.data()
        const currentLikes = data?.likes || 0
        await docRef.update({
            likes : currentLikes + 1
        })
        return res.status(200).json({
            success : true,
            message : `Berhasil like data dengan id ${id}`
        })
    }catch(error:any){
        res.status(500).json({
            success : false,
            message : `Error ${error.message}`
        })
    }
}