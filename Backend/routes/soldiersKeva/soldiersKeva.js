const express = require("express");
const router = express.Router();

const {
  find,
  findById,
  create,
  update,
  remove,
  findbyPersonalnumber,
} = require("../../controllers/soldiersKeva/soldiersKeva");

// find spec tipul
router.get("/", find);
router.get("/:id", findById);
//add pikod
router.post("/add", create); /**/
//update pikod
router.put("/update/:id", update);
//delete pikod
router.delete("/remove/:id", remove);

router.get("/findByPersonalnumber/:id", findbyPersonalnumber);

module.exports = router;
