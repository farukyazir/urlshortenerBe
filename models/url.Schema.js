import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
  originalUrl: {
    type: String,
    required: true,
  },
  shortUrl: {
    type: String,
    required: true,
    unique: true,
  },
  clicks: {
    type: Number,
    default: 0,
  },
  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
  },
  clicksHistory:[
    {
      clickedAt:{
        type:Date,
        default:Date.now
      }
    }
  ]
},
{
    timestamps:true
}
);

const Url = mongoose.model("Url", urlSchema);
export default Url;
