import { firestore } from "firebase-admin";
import db from "../config/db";

export const userCollection = db.collection('Users')
