
import db from "../config/db";
import { firestore } from 'firebase-admin'

export interface Tweet {
	id?: string
	authorId: string
	content: string
	createdAt?: firestore.Timestamp | Date
	likes?: number
}

export const tweetConverter: firestore.FirestoreDataConverter<Tweet> = {
	toFirestore(tweet: Tweet): firestore.DocumentData {
		return {
			authorId: tweet.authorId,
			content: tweet.content,
			createdAt: tweet.createdAt ?? firestore.Timestamp.now(),
			likes: tweet.likes ?? 0,
		}
	},
	fromFirestore(snapshot: firestore.QueryDocumentSnapshot): Tweet {
		const data = snapshot.data()
		return {
			id: snapshot.id,
			authorId: data.authorId,
			content: data.content,
			createdAt: data.createdAt,
			likes: data.likes,
		}
	}
}

export const TweetsCollection = db.collection('Tweets').withConverter(tweetConverter)