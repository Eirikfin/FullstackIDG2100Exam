import User from "../models/user.model.js";
import Quiz from "../models/quiz.model.js";
import asyncHandler from "../utils/asyncHandler.js";

// promote user to either 'researcher' or 'admin'
export async function promoteUser(req, res) {
    const { role } = req.body;

    if (role !== 'researcher' && role !== 'admin') {
        return res.status(400).json({ message: "Invalid role" });
    }

    const user = await User.findByIdAndUpdate(
        req.params.id,
        { role },
        { new: true }
    );

    return res.json(user);
}

const banUser = asyncHandler(async (req, res) => {
    const { banned } = req.body;

    // find target account to ban
    const target = await User.findById(req.params.id);
    if (!target) return res.sendStatus(404);

    console.log(target);
    // prevent banning other admins
    if (target.role === 'admin') {
        return res.status(403).json({ message: "Cannot ban admin accounts" });
    }

    // return early if it is already the correct state
    if (target.isBanned === banned) {
        return res.status(400).json({
            message: banned
                ? "User is already banned."
                : "User is not currently banned."
        });
    }

    // set `isBanned` to the boolean sent with the request body
    target.isBanned = banned;
    await target.save();
    return res.status(200).json({ data: target });
});

const getUsers = asyncHandler(async (req, res) => {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const search = req.query.search || '';

    // base query to get only verified users
    const query = { isVerified: true };

    // if there's a search query, add case-insensitive regex filter on username or email
    if (search) {
        query.$or = [
            { username: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } }
        ];
    }

    // get total count of matching users
    const total = await User.countDocuments(query);

    // fetch users for the current page with pagination
    const users = await User.find(query)
        .select('-password')
        .skip(skip)
        .limit(limit);

    if (users.length === 0) {
        return res.status(404).json({ message: "Users not found." });
    }

    return res.status(200).json({
        data: users,
        page,
        totalPages: Math.ceil(total / limit),
        total,
    });
});

const deleteUser = asyncHandler(async (req, res) => {
    const target = await User.findById(req.params.id);
    if (!target) return res.sendStatus(404);

    // prevent deleting fellow admins
    if (target.role === 'admin') {
        return res.status(403).json({ message: "Cannot delete admin accounts" });
    }

    // delete account
    await target.deleteOne();

    // respond with no body
    res.status(204).end();
});

// get quizzes of current user
const getOwnQuizzes = asyncHandler(async (req, res) => {
    // get the userId from the middleware (authentication/authorization)
    const userId = req.user.userId;
    if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    const { status, page = 1, limit = 10 } = req.query;

    const filter = { researcherId: userId };
    if (status) filter.status = status;

    const skip = (page - 1) * limit;
    const total = await Quiz.countDocuments(filter);

    // only return specific fields using .select()
    const quizzes = await Quiz.find(filter)
        .select('_id researcherId status createdAt updatedAt cover.title cover.img.path')
        .skip(skip)
        .limit(parseInt(limit))

    if (!quizzes.length) {
        return res.status(404).json({ message: 'No quizzes found.' });
    }

    return res.status(200).json({
        data: quizzes,
        page: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalItems: total,
    });
});

//get a user by id:
const getUserInfo = async (req, res) => {
    try{
        const user = await User.findById(req.user.userId);

        if(!user){
            return res.status(404).json({message: "User not found"});
        }

        const result = {
            firstname: user.firstname,
            lastname: user.lastname,
            email: user.email,
            role: user.role,
            profilePicFilename: user.profilePicFilename
        }


        return res.status(200).json(result);

    }catch(err){
        return res.status(500).json({message: "Server error", error: err.message});
    }
}


//update user profileImage
const updateProfileImg = async (req, res) => {
    try{

    if(!req.file){
        return res.status(400).json({message: "an image must be provided"})
    }

    const payload = {
        profilePicFilename: `/${req.file.path }` 
    }

    const user = await User.findByIdAndUpdate(req.user.userId, payload, {new: true});

    if(!user){
        return res.status(404).json({message: "User was not found."})
    }

    return res.status(200).json(user)
    }catch(err){
        return res.status(500).json({message: "Server error", error: err.message});
    }

}


const updateBio = async (req, res) => {
    try{
        const { description } = req.body;

        const user = await User.findByIdAndUpdate(req.user.userId, { description }, {new: true});

        if(!user){
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({message: "User bio was updated!"});

    }catch(err){
        return res.status(500).json({message: "Server error", error: err.message});
    }
} 



const userController = {
    banUser,
    getUsers,
    deleteUser,
    getOwnQuizzes,
    updateProfileImg,
    getUserInfo,
    updateBio,
}

export default userController;