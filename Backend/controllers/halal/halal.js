const Halal = require("../../models/halal/halal");

exports.find = (req, res) => {
  Halal.find((err, halal) => {
    if (err) res.send(err);
    res.json(halal);
  }).sort({ createdAt: -1 });
};

exports.findById = (req, res) => {
  Halal.findById(req.params.id, (err, halal) => {
    if (err) res.send(err);
    res.json(halal);
  });
};

exports.read = async (req, res) => {
  Halal.findById(req.params.id)
    .then((request) => res.json(request))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.create = (req, res) => {
  const personalnumber = req.body.personalnumber;
  const rank = req.body.rank;
  const name = req.body.name;
  const lastname = req.body.lastname;

  const idnum = req.body.idnum;
  const country_born = req.body.country_born;
  const family_status = req.body.family_status;
  const number_case_perants = req.body.number_case_perants;
  const number_case_widower = req.body.number_case_widower;
  const pikod = req.body.pikod;
  const ogda = req.body.ogda;
  const hativa = req.body.hativa;
  const gdod = req.body.gdod;
  const pikod_kashak = req.body.pikod_kashak;
  const ogda_kashak = req.body.ogda_kashak;
  const hativa_kashak = req.body.hativa_kashak;
  const gdod_kashak = req.body.gdod_kashak;
  const force = req.body.force;
  const type_service = req.body.type_service;
  const military_profession = req.body.military_profession;
  const type_minority = req.body.type_minority;
  const what_happend = req.body.what_happend;
  const Description_death = req.body.Description_death;
  const place_death = req.body.place_death;
  const cemetery = req.body.cemetery;
  const plot = req.body.plot;
  const row = req.body.row;
  const grave = req.body.grave;

  const familiar = req.body.familiar;
  const bereavement = req.body.bereavement;

  const date_born = req.body.date_born;
  const date_death = req.body.date_death;
  const date_death_heb =  req.body.date_death;

  const halal = new Halal({
    personalnumber,
    rank,
    name,
    lastname,

    idnum,
    date_born,
    country_born,
    family_status,
    number_case_perants,
    number_case_widower,
    familiar,
    pikod,
    ogda,
    hativa,
    gdod,
    pikod_kashak,
    ogda_kashak,
    hativa_kashak,
    gdod_kashak,
    force,
    type_service,
    military_profession,
    type_minority,
    bereavement,
    date_death,
    date_death_heb,
    what_happend,
    Description_death,
    place_death,
    cemetery,
    plot,
    row,
    grave,
  });
  halal.save((err, data) => {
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
  Halal.findById(req.params.id).then((request) => {
    request.personalnumber = req.body.personalnumber;
    request.idnum = req.body.idnum;
    request.rank = req.body.rank;
    request.name = req.body.name;
    request.lastname = req.body.lastname;
    request.country_born = req.body.country_born;
    request.family_status = req.body.family_status;
    request.number_case_perants = req.body.number_case_perants;
    request.pikod = req.body.pikod;
    request.ogda = req.body.ogda;
    request.hativa = req.body.hativa;
    request.gdod = req.body.gdod;

    request.pikod_kashak = req.body.pikod_kashak;
    request.ogda_kashak = req.body.ogda_kashak;
    request.hativa_kashak = req.body.hativa_kashak;
    request.gdod_kashak = req.body.gdod_kashak;

    request.force = req.body.force;
    request.type_service = req.body.type_service;
    request.military_profession = req.body.military_profession;
    request.type_minority = req.body.type_minority;
    request.what_happend = req.body.what_happend;
    request.Description_death = req.body.Description_death;
    request.place_death = req.body.place_death;
    request.cemetery = req.body.cemetery;
    request.plot = req.body.plot;
    request.row = req.body.row;
    request.grave = req.body.grave;

    request.familiar = req.body.familiar;
    request.bereavement = req.body.bereavement;

    request.date_born = req.body.date_born;

    request.date_death = req.body.date_death;

    request.date_death_heb = req.body.date_death_heb;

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
  Halal.findByIdAndDelete(req.params.id)
    .then((halal) => res.json(halal))
    .catch((err) => res.status(400).json("Error: " + err));
};

exports.findbypersonalnumber = (req, res) => {
  Halal.find({ personalnumber: req.params.id })
    .then((halal) => res.json(halal))
    .catch((err) => res.status(400).json("Error: " + err));
};
