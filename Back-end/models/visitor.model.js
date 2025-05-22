import mongoose from "mongoose";

const visitorSchema = new mongoose.Schema({
    visitorId: { type: String, unique: true, required: true },
    firstVisit: { type: Date, default: Date.now },
    lastVisit: { type: Date, default: Date.now },
    visitCount: { type: Number, default: 1 }
});
  
// TTL for 30 days after `lastVisit` field -> will expire document
visitorSchema.index({ lastVisit: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 30 });

const Visitor = mongoose.model('Visitor', visitorSchema);
export default Visitor;