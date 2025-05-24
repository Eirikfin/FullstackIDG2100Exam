/* import mongoose from "mongoose";

const researcherSchema = new mongoose.Schema({
    name: {type: String},
    email: {type: String, required: true},
    password: {type: String},
    role: {
        type: String,
        enum: ["researcher", "admin"],
        required: true
    },
    profileImg: {type: String, default: "/uploads/temp_profile.jpg"},
    description: {type: String}
});

const Researcher = mongoose.model("Researchers", researcherSchema);

export default Researcher; */