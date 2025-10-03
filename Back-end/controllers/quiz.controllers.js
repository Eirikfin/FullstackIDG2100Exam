import Quiz from "../models/quiz.model.js";
import Session from "../models/session.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import mongoose from "mongoose";

// const getQuizzes = asyncHandler(async (req, res, next) => {
//     const { researcherId, sortBy = "-responseCount", limit } = req.query;

//     // always only published quizzes
//     const match = { status: "published" };

//     // need to turn string to ObjectId to compare
//     if (researcherId) {
//         match.researcherId = new mongoose.Types.ObjectId(`${researcherId}`)
//     }

//     const pipeline = [
//         { $match: match },

//         {
//             $lookup: {
//                 from: "sessions",
//                 localField: "_id",
//                 foreignField: "quizId",
//                 as: "responses"
//             }
//         },

//         {
//             $addFields: {
//                 responseCount: { $size: "$responses" }
//             }
//         },

//         // lookup user data from 'users' collection by matching researcherId to _id
//         {
//             $lookup: {
//                 from: "users",
//                 localField: "researcherId",
//                 foreignField: "_id",
//                 as: "user"
//             }
//         },

//         { $unwind: "$user" },

//         {
//             // list fields to exclude (don't include responses either)
//             $project: {
//                 responses: 0,  
//                 "user.password": 0,
//                 "user.email": 0,
//                 "user.username": 0,
//                 "user.role": 0,
//                 "user.profilePicFilename": 0,
//                 "user.isVerified": 0,
//                 "user.isBanned": 0,
//                 "user.verificationToken": 0,
//                 "user.createdAt": 0,
//                 "user.updatedAt": 0,
//                 "__v": 0,       
//                 "user._id": 0
//             }
//         }
//     ];

//     if (sortBy) {
//         const dir = sortBy.startsWith("-") ? -1 : 1;
//         const field = sortBy.replace(/^[-+]/, "");
//         pipeline.push({ $sort: { [field]: dir } });
//     }

//     if (limit != null) {
//         pipeline.push({ $limit: parseInt(limit, 10) });
//     }

//     const quizzes = await Quiz.aggregate(pipeline);
//     res.json({ quizzes });
// });

const getQuizzes = asyncHandler(async (req, res, next) => {
    const { researcherId, sortBy = "-responseCount", page = 1, limit = 20 } = req.query;
    const match = { status: "published" };

    if (researcherId) {
        match.researcherId = new mongoose.Types.ObjectId(researcherId);
    }

    const skip = (parseInt(page, 10) - 1) * parseInt(limit, 10);
    const sortDir = sortBy.startsWith("-") ? -1 : 1;
    const sortField = sortBy.replace(/^[-+]/, "");

    const pipeline = [
        { $match: match },
        {
            $lookup: {
                from: "sessions",
                localField: "_id",
                foreignField: "quizId",
                as: "responses"
            }
        },
        {
            $addFields: {
                responseCount: { $size: "$responses" }
            }
        },
        {
            $lookup: {
                from: "users",
                localField: "researcherId",
                foreignField: "_id",
                as: "user"
            }
        },
        { $unwind: "$user" },
        {
            $project: {
                responses: 0,
                "user.password": 0,
                "user.email": 0,
                "user.username": 0,
                "user.role": 0,
                "user.profilePicFilename": 0,
                "user.isVerified": 0,
                "user.isBanned": 0,
                "user.verificationToken": 0,
                "user.createdAt": 0,
                "user.updatedAt": 0,
                "__v": 0,
                "user._id": 0
            }
        },
        {
            $sort: { [sortField]: sortDir }
        },
        {
            $facet: {
                quizzes: [
                    { $skip: skip },
                    { $limit: parseInt(limit, 10) }
                ],
                totalCount: [
                    { $count: "count" }
                ]
            }
        }
    ];

    const result = await Quiz.aggregate(pipeline);
    const quizzes = result[0].quizzes;

    // find out how many documents matches the criteria so client-side know
    const total = result[0].totalCount[0]?.count || 0;

    res.json({
        quizzes,
        page: parseInt(page, 10),
        totalPages: Math.ceil(total / limit),
        total
    });
});

// get a quiz from id, but check if it is either public (for viewers) or is fetched from an authorized researcher
const getQuiz = asyncHandler(async (req, res) => {
    const userId = req.user?.userId;
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) return res.status(404).json({ message: "Quiz was not found" });

    // compare researcher ID of the one requesting to view the quiz
    const isOwner = userId && quiz.researcherId.toString() === userId;
    const isPublic = quiz.status === 'published';

    if (!isPublic && !isOwner) {
        return res.status(403).json({ message: "You are not authorized to view this quiz." });
    }

    return res.status(200).json(quiz);
})

const createQuiz = asyncHandler(async (req, res) => {
    //get title and description from request
    const { title, description, feedback } = req.body;

    //if no file was uploade, create a default one:
    // TODO: could probably just have a temp image on the client-side it defaults to
    if (!req.file) {
        req.file = {
            originalname: "default.jpg",
            path: "/uploads/temp_profile.jpg"
        }
    };

    if (!req.user) {
        return res.status(403).json({ message: "User not logged in" });
    }

    // TODO: change to just use middleware to check for authorization
    if (!(req.user.role === "researcher" || req.user.role === "admin")) {
        return res.status(403).json({ message: "Only researcher or admins can create quizzes" });
    }

    //store the cover
    const cover = {
        cover: {
            title: title,
            description: description,
            img: {
                name: req.file.originalname,
                path: req.file.path
            }
        },
        //get id from token:
        researcherId: req.user.userId,
        feedback: feedback
    }

    //save to db:
    const quiz = new Quiz(cover)
    await quiz.save();

    return res.status(201).json(quiz);
})

const deleteQuiz = asyncHandler(async (req, res) => {
    const id = req.params.id;

    const quiz = await Quiz.findById(id);
    if (!quiz) return res.status(404).json({ message: "Quiz was not found" });

    // check authorization before deleting
    if (req.user.userId != quiz.researcherId) {
        return res.status(403).json({ message: "Can not delete someone else's quiz." });
    }

    await quiz.deleteOne();
    res.status(204).json({ message: "Quiz deleted successfully" });
});

const addQuestion = asyncHandler(async (req, res) => {
    if (!req.user) return res.status(403).json({ message: "User not logged in" });

    const quiz = await Quiz.findById(req.params.id)

    if (!quiz) return res.status(404).json({ message: "Quiz was not found" });
    console.log(quiz);

    if (req.user.userId != quiz.researcherId) {
        return res.status(403).json({ message: "Can not edit someone else's quiz." });
    }

    const { question } = req.body

    quiz.questions.push(question);

    await quiz.save();

    // retrieve the last question after saving (so this one...)
    const addedQuestion = quiz.questions[quiz.questions.length - 1];
    return res.status(200).json({ message: "Added Question!", quiz: quiz, question: addedQuestion });
})

const updateQuizCover = asyncHandler(async (req, res) => {
    const quizId = req.params.id;
    const { title, description, feedback } = req.body;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) return res.status(404).json({ message: "Quiz was not found" });

    console.log('quiz', quiz);

    if (req.user.userId != quiz.researcherId) {
        return res.status(403).json({ message: "Can not edit someone else's quiz." });
    }

    const updatedCover = {
        'cover.title': title,
        'cover.description': description,
        'feedback': feedback
    };

    if (req.file) {
        updatedCover['cover.img'] = {
            name: req.file.originalname,
            path: req.file.path
        };
    }

    // run schema valdator again, update quiz cover, and return the newest version
    const updatedQuiz = await Quiz.findByIdAndUpdate(
        quizId,
        { $set: updatedCover },
        { new: true, runValidators: true }
    );

    res.status(200).json(updatedQuiz);
});


const updateQuestion = asyncHandler(async (req, res) => {
    const { id, questionId } = req.params;
    const { question } = req.body

    const quiz = await Quiz.findById(id);
    if (!quiz) return res.status(404).json({ message: "Quiz was not found" });

    if (req.user.userId != quiz.researcherId) {
        return res.status(403).json({ message: "Can not edit someone else's quiz." });
    }

    // find question by id within the array
    const currentQuestion = quiz.questions.find(q => q._id.toString() === questionId);
    if (!currentQuestion) return res.status(404).json({ message: "Question not found" });

    // update the fields of the question
    Object.assign(currentQuestion, question);
    await quiz.save();

    res.status(200).json({ message: "Question updated successfully", currentQuestion });
})


const deleteQuestion = asyncHandler(async (req, res) => {
    const { id, questionId } = req.params

    const quiz = await Quiz.findById(id);
    if (!quiz) return res.status(404).json({ message: "Quiz was not found" });

    if (req.user.userId != quiz.researcherId) {
        return res.status(403).json({ message: "Can not edit someone else's quiz." });
    }

    const questionIndex = quiz.questions.findIndex(
        (q) => q._id.toString() === questionId
    );

    if (questionIndex === -1) {
        return res.status(404).json({ message: "Question not found in quiz" });
    }

    // remove question from array
    quiz.questions.splice(questionIndex, 1);
    await quiz.save();

    res.status(200).json({ message: "Question deleted successfully" });
});

// taken from Christine (oblig 2)
const updateQuizStatus = asyncHandler(async (req, res) => {
    const { id } = req.params;

    // get status the quiz should be updated to
    const { status } = req.body;

    // find the quiz the participant is planning to take
    const quiz = await Quiz.findById(id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

    // make sure the status
    if (quiz.status !== status) {
        quiz.status = status;
        await quiz.save();
        return res.status(200).json({ message: 'Quiz status changed successfully', quiz })
    }

    // return a 200 OK, and the quiz data
    return res.status(200).json({ message: 'Quiz status is already the same', quiz });
});

// count how many quizzes exists using `countDocuments()` method
const countQuizzes = asyncHandler(async (req, res) => {
    // calculate the date one week ago
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const counts = await Quiz.aggregate([
        {
            $facet: {
                totalCount: [{ $count: "count" }],
                lastWeekCount: [
                    { $match: { createdAt: { $gte: oneWeekAgo } } },
                    { $count: "count" }
                ]
            }
        }
    ]);

    const totalQuizzes = counts[0].totalCount[0]?.count || 0;
    const quizzesLastWeek = counts[0].lastWeekCount[0]?.count || 0;

    return res.status(200).json({ totalQuizzes, quizzesLastWeek });
});

const getResponsesByQuizId = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const userId = req.user.userId;

    // first fetch the quiz to compare `researcherId` with user that requested the data
    const quiz = await Quiz.findById(id);
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });

    if (quiz.researcherId.toString() !== userId.toString()) {
        return res.status(403).json({ message: "Not authorized to view this quiz's sessions" });
    }

    // build filter
    const filter = { quizId: id };

    if (req.query.status) filter.status = req.query.status;
    if (req.query.gender) filter['demographics.gender'] = req.query.gender;
    if (req.query.ageGroup) filter['demographics.ageGroup'] = req.query.ageGroup;

    if (req.query.aiFamiliarity) {
        const num = parseInt(req.query.aiFamiliarity);

        if (!isNaN(num)) {
            filter['demographics.aiFamiliarity'] = num;
        }
    }

    // if everything is slay, fetch sessions
    const sessions = await Session.find(filter);

    // get list of valid question IDs as strings
    const validIds = quiz.questions.map(q => q._id.toString());

    // only keep answeres to questions that still exist in quiz
    const cleanedSessions = sessions.map(session => {
        const filteredAnswers = session.answers.filter(ans =>
            validIds.includes(ans.questionId.toString())
        );

        // return a new session object with filtered answers (keeping other props)
        return { ...session.toObject(), answers: filteredAnswers };
    });

    res.status(200).json({ quiz, sessions: cleanedSessions });
});

const quizController = {
    getQuizzes,
    getQuiz,
    createQuiz,
    updateQuizCover,
    deleteQuiz,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    updateQuizStatus,
    countQuizzes,
    getResponsesByQuizId
}

export default quizController;
