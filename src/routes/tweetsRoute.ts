import { Router } from "express";
import { createTweet, getAllTweets, likeTweet } from "../controllers/tweetsController";
import { authMiddleware } from "../middleware/authMiddleware";

const TweetRoute = Router()

TweetRoute.get("/",getAllTweets)
TweetRoute.post("/",authMiddleware,createTweet)
TweetRoute.patch("/:id/like",likeTweet)
export default TweetRoute