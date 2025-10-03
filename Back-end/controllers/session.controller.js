import Session from "../models/session.model.js"
import { sendQuizResultsEmail } from "../services/mailService.js";
import Quiz from "../models/quiz.model.js";
import asyncHandler from "../utils/asyncHandler.js";

//starting a session
export const createSession = async (req, res) => {
    try {
        const { quizId, startTime, status } = req.body;


        const session = new Session({
            quizId,
            startTime,
            status
        })

        await session.save()

        return res.status(200).json(session);
    } catch (err) {
        return res.status(500).json({ message: "Server error", error: err.message });
    }
}
//adding answer to session
export const addAnswer = async (req, res) => {
    try {
        const { questionId, selectedAnswer, isCorrect, timetaken } = req.body;
        //participant session
        const session = await Session.findById(req.params.id);

        if (!session) {
            return res.status(404).json({ message: "Session not found" });
        }

        const answer = {
            questionId: questionId,
            selectedAnswer: selectedAnswer,
            isCorrect: isCorrect,
            timetaken: parseInt(timetaken) - parseInt(session.startTime)
        }

        console.log(answer);
        session.answers.push(answer);
        await session.save()

        return res.status(200).json(answer)


    } catch (err) {
        return res.status(500).json({ message: "Server error", error: err.message });
    }
}
//add demograpics and conclude the session:
export const addDemoGraphics = async (req, res) => {

    try{
        const {status, demographics, endTime} = req.body

        const session = await Session.findByIdAndUpdate(
            req.params.id, 
            {status, demographics, endTime}, 
            {new: true});

        if (!session) {
            return res.status(404).json({ message: "Session Id was not found" });
        }

        return res.status(200).json({ session });
    } catch (err) {
        return res.status(500).json({ message: "Server error", error: err.message });
    }
}

export const abandonSession = async (req, res) => {
    try{
        const {status} = req.body

        const session = await Session.findByIdAndUpdate(req.params.id, {status}, { new:true });

        if(!session) {
            return res.status(404).json({ message: "Session Id was not found" });
        }

        return res.status(200).json({ message: "Session was abandoned" })
    }catch(err){
        return res.status(500).json({message: "Server error", error: err.message});
    }
}

//return how the participant did:
export const getParticipantResults = async (req, res) => {
  
    try{
        const session = await Session.findById(req.params.id).lean();
        
        if(!session){
            return res.status(404).json({message: "session was not found"});
        }

        //total answers:
        const totalAnswers = session.answers.length;
        const totalTime = (
            Number(session.endTime) - Number(session.startTime))
            / 1000;
        //amount of correct answers:
        let correct = 0;
    
        session.answers.forEach(answer => {
            if(answer.isCorrect == true){
                correct++
            }
            answer.timetaken = answer.timetaken / 1000;
        });
        const response = {
            totalAnswers: totalAnswers,
            correctAnswers: correct,
            totalTime: totalTime,
            answers: session.answers
            
        }
        return res.status(200).json(response)
    }catch(err){
        return res.status(500).json({ message: "Server error", error: err.message});
    }
} 

//return results of all participants in a quiz:
export const getQuizResults = async (req, res) => {

}

export async function getParticipantResultsForSession(session) {
    const quiz = await Quiz.findById(session.quizId);
    if (!quiz) throw new Error("Quiz not found");

    const detailedAnswers = session.answers.map(answer => {
        const question = quiz.questions.id(answer.questionId);
        return {
            questionText: question?.questionText || "Question not found",
            selectedAnswer: answer.selectedAnswer,
            isCorrect: answer.isCorrect,
            explanation: question?.explanation || {},
        };
    });

    return {
        totalQuestions: session.answers.length,
        correctAnswers: session.answers.filter(a => a.isCorrect).length,
        timeTaken: session.answers.reduce((total, a) => total + a.timetaken, 0),
        demographics: session.demographics || {},
        answers: detailedAnswers,
    };
}

export async function addSessionEmail(req, res) {
    const { id } = req.params;
    const { email } = req.body;
    try {
        const session = await Session.findByIdAndUpdate(id, { email }, { new: true });
        if (!session) return res.status(404).json({ message: 'Session not found' });

        const results = await getParticipantResultsForSession(session);

        await sendQuizResultsEmail(email, results, session.answers);
        res.json({ message: 'Email saved and results sent' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
}


export const QuizResultsForParticipant = async (req, res) => {
    try{
        const sessions = await Session.find({quizId: req.params.id});

        if(sessions.length === 0){
            return res.status(204).json({ message: "no Participants has answered yet" });
        }


        let correctAnswers = 0;
        let totalAnswers = 0;
        sessions.forEach(session => {
            session.answers.forEach(answer => {
                if(answer.isCorrect){
                    correctAnswers++
                }
            
            }) 
                totalAnswers += session.answers.length
        })

        const averageScore = (correctAnswers / totalAnswers) * 100;

        const response = {
            participants: sessions.length,
            totalAnswers: totalAnswers,
            correctAnswers: correctAnswers,
            averageScore: Number(averageScore.toFixed(2))
        }

        return res.status(200).json(response)



    }catch(err){
        return res.status(500).json({ message: "Server error", error: err.message});
    }
}