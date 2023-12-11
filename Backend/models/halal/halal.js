const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const halalSchema = new mongoose.Schema(
  {
    personalnumber: { type: String, unique: true, required: true },
    idnum: { type: String, require: true, default: "" }, // , require: true
    rank: { type: String, required: true },
    name: { type: String, require: true },
    lastname: { type: String, require: true },
    date_born: { type: String, default: "" },
    country_born: { type: String },
    family_status: { type: String },
    number_case_perants: { type: String },
    number_case_widower: { type: String },
    familiar: { type: String },
    pikod: { type: String, require: true },
    ogda: { type: String, require: true },
    hativa: { type: String, require: true },
    gdod: { type: String, require: true },
    pikod_kashak: { type: String },
    ogda_kashak: { type: String },
    hativa_kashak: { type: String },
    gdod_kashak: { type: String },
    force: { type: String },
    type_service: { type: String },
    military_profession: { type: String },
    type_minority: { type: String },
    bereavement: { type: String },
    date_death: { type: String, default: "" },
    date_death_heb: { type: String, default: "" },
    what_happend: { type: String },
    Description_death: { type: String },
    place_death: { type: String },
    cemetery: { type: String },
    plot: { type: String },
    row: { type: String },
    grave: { type: String },
  },
  { timestamps: true }
);

const Halal = mongoose.model("Halal", halalSchema);

module.exports = Halal;
