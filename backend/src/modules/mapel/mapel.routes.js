const express = require("express");
const router = express.Router();

const mapelController = require("./mapel.controller");


router.get("/", mapelController.getAllMapel);

router.get("/:id", mapelController.getMapelById);

router.post("/", mapelController.createMapel);

router.put("/:id", mapelController.updateMapel);

router.delete("/:id", mapelController.deleteMapel);


module.exports = router;