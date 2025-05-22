import mongoose from 'mongoose';


const artifactSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    artifact: {
        name: {type: String},
        path: { 
                type: String,
                required: true,
            },
        mediaType: {
                type: String,
                required: true,
                enum: ['image', 'video', 'audio', 'text']
            }
        }
});

const Artifact = mongoose.model("Artifact", artifactSchema);

export default Artifact;