import mongoose from "mongoose";

const requestLogSchema = new mongoose.Schema({
    hour: { type: Date, unique: true, required: true },
    count: { type: Number, default: 1 }
});
  
// static method to increment the count for the given hour for x day (or create if document is missing)
requestLogSchema.statics.incrementHour = async function (date = new Date()) {
    const hour = new Date(date);
    hour.setMinutes(0, 0, 0);

    return this.findOneAndUpdate(
        { hour },
        { $inc: { count: 1 } },
        { upsert: true, new: true }
    );
};
const RequestLog = mongoose.model('RequestLog', requestLogSchema);
export default RequestLog;