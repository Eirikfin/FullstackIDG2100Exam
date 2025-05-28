import Session from "../Models/session.model.js"

//starting a session
export const createSession = async (req, res) => {
    try{
        const {quizId, startTime, status} = req.body;


        const session = new Session({
            quizId,
            startTime,
            status
    })

        await session.save()

        return res.status(200).json(session);
    }catch(err){
        return res.status(500).json({message: "Server error", error: err.message});
    }
}
//adding answer to session
export const addAnswer = async (req, res) => {
    try{
        const {questionId, selectedAnswer, isCorrect, timetaken} = req.body;
        //participant session
        const session = await Session.findById(req.params.id);

        if(!session){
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


    }catch(err){
        return res.status(500).json({message: "Server error", error: err.message});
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

        if(!session) {
            return res.status(404).json({message: "Session Id was not found" });
        }

        return res.status(200).json({session});
    }catch(err){
        return res.status(500).json({message: "Server error", error: err.message});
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