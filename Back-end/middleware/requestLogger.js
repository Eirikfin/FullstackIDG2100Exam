import RequestLog from '../models/requestLog.model.js';

// log every API request to backend
const logRequest = async (req, res, next) => {
  try {
    const hour = new Date();
    hour.setMinutes(0, 0, 0); // round to nearest hour

    await RequestLog.findOneAndUpdate(
      { hour },
      { $inc: { count: 1 } },
      { upsert: true, new: true }
    );
  } catch (err) {
    console.error('Error logging request:', err);
    // Don't block request even if logging fails
  }

  next();
};

export default logRequest;
