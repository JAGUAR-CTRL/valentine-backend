import mongoose from "mongoose"


const messageSchema = mongoose.Schema({
    message: { type: String, required: true}
})

const Message = await mongoose.model("Message", messageSchema);
export default Message;