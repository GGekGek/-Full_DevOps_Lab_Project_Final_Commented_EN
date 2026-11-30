import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    sector: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    website: { type: String, default: null },
    contactName: { type: String, default: null },
    contactEmail: { type: String, required: true, trim: true },
    contactPhone: { type: String, default: null }
  },
  { timestamps: true }
);

export default mongoose.model("Company", companySchema);
