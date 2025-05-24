import User from "../models/user.model.js";

export async function promoteUser(req, res) {
    const { role, researcherID } = req.body;
    if (role !== 'researcher' && role !== 'admin') {
        return res.status(400).json({ message: "Invalid role" });
    }
    const user = await User.findByIdAndUpdate(
        req.params.id,
        { role, researcherID: role === 'researcher' ? researcherID : undefined },
        { new: true }
    );
    res.json(user);
}

// copied from Christine (Oblig 2)
const getUsers = async (_, res) => {
    try {
        // find all users by id, but omit 'admin' accounts, non-verfied accounts and fields that would be a security risk
        const users = await User.find({
            role: { $ne: 'admin' },
            isVerified: true
        }).select('-password');

        if (users.length === 0) {
            return res.status(404).json({ message: "Users not found." });
        }
        
        return res.status(200).json({ data: users });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Error getting users. Please try again." });
    }
}

const userController = {
    getUsers
}

export default userController;