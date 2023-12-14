const mongoose = require("mongoose");
const { strategies } = require("passport");
const { ObjectId } = mongoose.Schema;

const militaryindustrySchema = new mongoose.Schema(
  {
    personalnumber: { type: String },
    date_need: { type: Date, default: new Date() },
    ztakahim: { type: Number },
    tvachOgdati: { type: Number },
    egedTeneVeMerhavim: { type: Number },
    matkaliyot: { type: Number },
    atoda: { type: Number },

    reservationCenters: { type: Number },
    yachsam: { type: Number },
    pakladVeMesayat: { type: Number },
    unitsMatkaliyot: { type: Number },
  },
  { timestamps: true }
);

const Militaryindustry = mongoose.model(
  "Militaryindustry",
  militaryindustrySchema
);

module.exports = Militaryindustry;
