import mongoose from "mongoose";

const InquirySchema = new mongoose.Schema({
	name: String,
	phone: String,
	email: String,
	message: String,
	createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Inquiry ||
mongoose.model("Inquiry", InquirySchema);
