import Express  from "express"
import UserRoute from "./routes/userRoute"
import TweetRoute from "./routes/tweetsRoute"
import cors from "cors"
const app = Express()
const PORT = 4000

app.use("/users",UserRoute)
app.use("/tweets",TweetRoute)
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})