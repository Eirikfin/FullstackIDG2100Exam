import { v4 as uuidv4 } from "uuid";
import Visitor from "../models/visitor.model.js";
import asyncHandler from "../utils/asyncHandler.js";

// add `visitorId` from cookies if it doesn't exist in collection already, else update the existing one
const addAndUpdateVisitor = asyncHandler(async (req, res) => {
	let visitorId = req.cookies.visitorId;

	// create a `visitorId` in cookies if it isn't set
	if (!visitorId) {
		// generate a UUID for the `vistorId` as the value, and set the max age of cookie to a month
		visitorId = uuidv4();
		res.cookie("visitorId", visitorId, {
			httpOnly: true,
			maxAge: 1000 * 60 * 60 * 24 * 30,
		});
	}

	await Visitor.findOneAndUpdate(
		{ visitorId: visitorId },
		{ $set: { lastVisit: new Date() }, $inc: { visitCount: 1 } },
		{ upsert: true }
	);

	return res.status(200).json({ success: true });
});

// get visitors within the last week
const getWeeklyVisitors = asyncHandler(async (_, res) => {
	const oneWeekAgo = new Date();
	// get date one week ago
	oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

	// only count documents that is greater than or equal the date one week ago
	const uniqueVisitors = await Visitor.countDocuments({
		lastVisit: { $gte: oneWeekAgo },
	});

	return res.status(200).json({ data: uniqueVisitors });
});

const visitController = {
	addAndUpdateVisitor,
	getWeeklyVisitors,
};

export default visitController;
