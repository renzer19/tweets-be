import * as admin from 'firebase-admin'
import path from 'path'

const ServiceAccount = require(path.resolve(__dirname,'./firebase.config.json'))
admin.initializeApp({
    credential : admin.credential.cert(ServiceAccount as admin.ServiceAccount)
})
const db = admin.firestore()

export default db