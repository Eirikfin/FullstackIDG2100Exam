// Taken from Oblig 3, VulcanicLogic / Adrian
import User from '../models/user.model.js';
import Quiz from '../models/quiz.model.js';

/* // Get all researchers in the Db
exports.getAllResearchers = async (req, res) => {
    try {
        const researchers = await Researcher.find();
        res.json({ researchers });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}; */

export const getAllResearchers = async (req, res) => {
    try {
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
        const skip = (page - 1) * limit;

        const query = { role: 'researcher' };

        const [researchers, total] = await Promise.all([
            User.find(query)
                .select('-password -email -verificationToken')
                .skip(skip)
                .limit(limit),
            User.countDocuments(query)
        ]);

        res.json({
            researchers,
            page,
            totalPages: Math.ceil(total / limit),
            total
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// fetch a researcher by their ID
export const getResearcherById = async (req, res) => {
    try {
        const researcher = await User.findOne({ _id: req.params.id, role: 'researcher' }).select('-password -email -verificationToken');
        if (!researcher) return res.status(404).json({ error: 'Not found' });

        const quizzes = await Quiz.find({ researcherId: researcher._id });

        res.json({ researcher, quizzes });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Function to delete a researcher from the DB
export const deleteResearcher = async (req, res) => {
    try {
        const researcher = await User.findOneAndDelete({ _id: req.params.id, role: 'researcher' });
        if (!researcher) {
            return res.status(404).json({ message: "Couldn't find researcher" });
        }
        res.json({ message: "Researcher has been deleted" });
    } catch (err) {
        console.error("There was an error when deleting the researcher", err);
        res.status(500).json({ error: err.message });
    }
};
