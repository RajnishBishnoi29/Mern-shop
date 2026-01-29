import mongoose from "mongoose";

const bannerSchema = new mongoose.Schema({
  image: { type: String, required: true },
});

export default mongoose.model("Banner", bannerSchema);
