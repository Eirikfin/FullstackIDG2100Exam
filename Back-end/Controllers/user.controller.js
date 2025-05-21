import User from "../models/userSchema.js";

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