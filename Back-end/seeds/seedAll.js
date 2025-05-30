import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/user.model.js";
import Quiz from "../models/quiz.model.js";
import Artifact from "../models/artifacts.model.js";

dotenv.config();

async function seed() {
    await mongoose.connect(process.env.MONGO_URI);

    await User.deleteMany({});
    await Quiz.deleteMany({});
    await Artifact.deleteMany({});

    const admin = await User.create({
        username: "Administrator",
        firstname: "Admin",
        lastname: "Lastname",
        email: "admin@example.com",
        password: "Admin#1234",
        role: "admin",
        isVerified: true,
    });

    const researcher = await User.create({
        username: "researcher1",
        firstname: "Richard",
        lastname: "Archer",
        email: "researcher1@example.com",
        password: "Researcher#1234",
        role: "researcher",
        isVerified: true,
        title: "AI Specialist",
        profilePicFilename: "/uploads/temp_profile.jpg",
        description: "AI specialist with a passion for illustration and the impact of AI on art"
    });
    
    
    const researcher2 = await User.create({
        username: "researcher2",
        firstname: "Alice",
        lastname: "Wonderland",
        email: "researcher2@example.com",
        password: "Researcher#1234",
        role: "researcher",
        isVerified: true,
        title: "AI Technician",
        profilePicFilename: "/uploads/temp_profile.jpg",
        description: "AI technician who likes cats"
    });

    const quiz = await Quiz.create({
        researcherId: researcher._id,
        cover: {
            title: "Sample Quiz",
            description: "A sample quiz",
            img: {
                name: "temp_profile.jpg",
                path: "/uploads/temp_profile.jpg"
            }
        },
        published: true,
        feedback: "afterQuiz",
        questions: [
            {
                questionText: "Is this image AI-generated?",
                questionType: "isAi",
                correctAnswer: "Yes",
                explaination: {
                    technical: "Look for artifacts.",
                    considerations: "AI images often have odd details."
                }
            }
        ]
    });

    await Artifact.create({
        userId: researcher._id,
        artifact: {
            name: "Sample Image",
            path: "/uploads/temp_profile.jpg",
            mediaType: "image"
        }
    });

    console.log("Seeding complete!");
    process.exit();
}

seed();