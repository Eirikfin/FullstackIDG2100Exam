import mongoose from "mongoose";

const sessionSchema = mongoose.Schema({
    //quiz the participant is taking
    quizId:{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "Quizzes"
    },
    email: {
        type: String,
        //email validation
        match: /.+\@.+\..+/
    },
    // when they started and ended the quiz
    startTime: {type: Number},
    endTime: {type: Number},
    deviceType: {type: String},
    //state of session
    status: {
        type: String,
        enum: ["active", "abandoned", "finished"],
        required: true
    },
    //taken from Oblig 2: Eirik
    demographics: {
        gender:{
            type: String,
            enum: ["Male", "Female", "Other"],
        },
        ageGroup:{
            type: String,
            enum: ["less than 18", "18 to 24", "25 to 35", "36 to 55", "56 or older"],
        },
        aiFamiliarity: {
            type: Number,
            min: 1,
            max: 7
        }
    },
    //participants answers:
    answers: [{
        questionId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,    
        },
        selectedAnswer: {
            type: String,
            required: true,
        },
        isCorrect: {
            type: Boolean,
            required: true
        },
        timetaken: {
            type: Number,

        }
    }]
});

const Session = mongoose.model("Sessions", sessionSchema);

export default Session;