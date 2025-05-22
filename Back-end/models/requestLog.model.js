import mongoose from "mongoose";

const requestLogSchema = new mongoose.Schema({
    hour: { type: Date, unique: true, required: true },
    count: { type: Number, default: 1 }
});
  
const RequestLog = mongoose.model('RequestLog', visitorSchema);
export default RequestLog;