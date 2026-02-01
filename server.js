import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import Message from "./Message.model.js"
import {config} from "dotenv"
import { type } from "os";
config();
const app = express();
app.use(express.json());
app.use(cors({
    origin: ['https://evangel-special.netlify.app', 'http://localhost:5173']
}));

mongoose.connect(process.env.MONGODB_URI).then(() => console.log('Connected to database...'))

app.get("/", (req, res) => {
    res.send({message: "Working..."})
})

app.post("/message", (req, res) => {
    const {message} = req.body;
    const newMessage = new Message({message});
    newMessage.save();
    res.json(newMessage);
})

app.listen(process.env.PORT, () => {
    console.log('Server running...')
})
