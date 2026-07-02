const express = require("express");

const router = express.Router();

const sppController = require("./spp.controller");


router.get("/", sppController.getAllSPP);

router.get("/:id", sppController.getSPPById);

router.post("/", sppController.createSPP);

router.put("/:id", sppController.updateSPP);

router.delete("/:id", sppController.deleteSPP);


module.exports = router;