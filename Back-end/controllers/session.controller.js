import Session from "../Models/session.model.js"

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