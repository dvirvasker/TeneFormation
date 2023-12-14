const mongoose = require("mongoose");
const { strategies } = require("passport");
const { ObjectId } = mongoose.Schema;

const holiyotSchema = new mongoose.Schema(
  {
    personalnumber: { type: String },
    date_need: { type: Date, default: new Date() },
    eged: { type: Number },
    hatal: { type: Number },
    masha: { type: Number },
    rapat: { type: Number },
  },
  { timestamps: true }
);

const Holiyot = mongoose.model("Holiyot", holiyotSchema);

module.exports = Holiyot;
