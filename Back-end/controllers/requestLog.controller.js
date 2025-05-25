import { v4 as uuidv4 } from "uuid";
import requestLog from "../models/requestLog.model.js";
import asyncHandler from "../utils/asyncHandler.js";

const getRequestMetrics = asyncHandler(async (req, res) => {
    // calculate start and end of today
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date(start);
    end.setDate(end.getDate() + 1);

    const logs = await requestLog
        .find({ hour: { $gte: start, $lt: end } })
        .select('hour count')
        .sort("hour")
        .lean();

    return res.status(200).json({ data: logs });
});

const requestLogController = {
    getRequestMetrics
};

export default requestLogController;
