import RequestLog from '../models/requestLog.model.js';

export default async function requestLogger(req, res, next) {
	// only log API routes
	if (req.path.startsWith('/api/')) {
		try {
			// increment the counter for the current hour (upsert)
			await RequestLog.incrementHour();
		} catch (err) {
			console.error('RequestLogger error:', err);
		}
	}
    next();
}
