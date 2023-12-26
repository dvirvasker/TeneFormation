const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const kshirotSchema = new mongoose.Schema(
  {
      // week_name: { type: String , required: true},
      // c3 : { type: Number, default: 0},
      // c4 : { type: Number, default: 0},
      // namer : { type: Number, default: 0},
      // zma : { type: Number, default: 0},

      weeksArray:[Object],
  },

  { timestamps: true }
);


const Kshirot = mongoose.model("kshirot", kshirotSchema);

module.exports = Kshirot;
