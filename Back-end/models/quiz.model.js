import mongoose from "mongoose";

const quizSchema = mongoose.Schema({
    researcherId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    //quiz coverpage / card display: 
    cover: {
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true
        },
        img: {
            name: { type: String },
            path: { type: String }
        }
    },
    published: { type: Boolean, default: false },
    //will feedback be end of question or end of quiz?:
    feedback: {
        type: String,
        required: true,
        enum: ["afterQuestion", "afterQuiz"]
    },
    //quiz Questions:
    questions: [{
        //artifacts/stimuli tied to a Question.
        artifacts: [{
            name: { type: String },
            path: {
                type: String,
                required: true,
            },
            mediaType: {
                type: String,
                required: true,
                enum: ['image', 'video', 'audio', 'text']
            },
            aiGenerated: {
                type: Boolean,
                required: true
            },
        }],
        //other info:
        questionText: {
            type: String,
            required: true,
        },
        //type of question
        questionType: {
            type: String,
            required: true,
            enum: ["isAi", "selectAi", "other"]
        },
        //answer alternatives
        // Capital A here?
        Alternatives: [
            { type: String }
        ],
        //correct answer
        correctAnswer: {
            type: String,
            required: true
        },
        //explaination either after answer or end of quiz
        // spelling error here, probably doesn't matter but just so we know
        explaination: {
            technical: { type: String }, //why we can see if its aigenerated
            considerations: { type: String } //implications 
        },
    }],
    status: {
        type: String,
        enum: ['draft', 'closed', 'published'],
        default: 'draft'
    },
    createdAt: {
        type: Date,
        default: Date.now,
        immutable: true
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

const Quiz = mongoose.model("Quizzes", quizSchema);

export default Quiz;