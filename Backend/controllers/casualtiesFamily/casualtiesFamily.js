const CasualtiesFamily = require("../../models/casualtiesFamily/casualtiesFamily.model");

exports.find = (req, res) => {
  CasualtiesFamily.find((err, report) => {
    if (err) res.send(err);
    res.json(report);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
  CasualtiesFamily.findById(req.params.id, (err, report) => {
    if (err) res.send(err);
    res.json(report);
  });
};

exports.create = (req, res) => {
  const idNumber = req.body.idNumber;
  const soldiersKeva = req.body.soldiersKeva;
  const casualties = req.body.casualties;
  // const casualtiesPersonalnumber = req.body.casualtiesPersonalnumber;

  const relationship = req.body.relationship;

  const firstName = req.body.firstName;
  const lastName = req.body.lastName;

  const address = req.body.address;
  const city = req.body.city;

  const phoneNumber = req.body.phoneNumber;
  const phoneNumber2 = req.body.phoneNumber2;

  const letterReciver = req.body.letterReciver;
  const giftReciver = req.body.giftReciver;
  const visitWanted = req.body.visitWanted;

  const note = req.body.note;

  const report = new CasualtiesFamily({
    idNumber,
    soldiersKeva,
    // casualtiesPersonalnumber,
    casualties,

    relationship,

    firstName,
    lastName,

    address,
    city,

    phoneNumber,
    phoneNumber2,

    letterReciver,
    giftReciver,
    visitWanted,

    note,
  });
  report.save((err, data) => {
    if (err) {
      return res.status(400).json({
        error: err,
      });
    }
    res.json(data);
  });
};

exports.update = (req, res) => {
  console.log(req.params.id);
  console.log(req.body);
  CasualtiesFamily.findById(req.params.id).then((request) => {
    request.idNumber = req.body.idNumber;
    request.soldiersKeva = req.body.soldiersKeva;
    // request.casualtiesPersonalnumber = req.body.casualtiesPersonalnumber;
    request.casualties = req.body.casualties;

    request.relationship = req.body.relationship;

    request.firstName = req.body.firstName;
    request.lastName = req.body.lastName;

    request.address = req.body.address;
    request.city = req.body.city;

    request.phoneNumber = req.body.phoneNumber;
    request.phoneNumber2 = req.body.phoneNumber2;

    request.letterReciver = req.body.letterReciver;
    request.giftReciver = req.body.giftReciver;
    request.visitWanted = req.body.visitWanted;

    request.note = req.body.note;

    request.save((err, data) => {
      if (err) {
        return res.status(400).json({
          error: err,
        });
      }
      res.json(data);
    });
  });
};

exports.remove = (req, res) => {
  CasualtiesFamily.findByIdAndDelete(req.params.id)
    .then((report) => res.json(report))
    .catch((err) => res.status(400).json("Error: " + err));
};

// exports.findbyCasualtiesPersonalnumber = (req, res) => {
//   CasualtiesFamily.find({ casualtiesPersonalnumber: req.params.id })
//     .then((report) => res.json(report))
//     .catch((err) => res.status(400).json("Error: " + err));
// };
exports.findByCasualtiesID = (req, res) => {
  CasualtiesFamily.find({ casualties: req.params.id })
    .then((report) => {
      console.log("===============================================");
      console.log(report);
      console.log("===============================================");
      return res.json(report);
    })
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.findbySoldiersKeva = (req, res) => {
  CasualtiesFamily.find({ soldiersKeva: req.params.id })
    .then((report) => res.json(report))
    .catch((err) => res.status(400).json("Error: " + err));
};
