import mongoose from "mongoose";

const ClientSchema = new mongoose.Schema(
    {
        FirstName: { type: String, required: true },
        LastName: { type: String, required: true },
        email: { type: String, required: true },
        adress: { type: String, required: true },
        tel: { type: String, required: true },
        password: { type: String, required: true }

    }
);
const Client = mongoose.model('Client', ClientSchema);
export default Client;