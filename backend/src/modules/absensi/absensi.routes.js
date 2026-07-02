const express = require("express");

const router = express.Router();

const absensiController = require("./absensi.controller");


router.get("/", absensiController.getAllAbsensi);

router.get("/:id", absensiController.getAbsensiById);

router.post("/", absensiController.createAbsensi);

router.put("/:id", absensiController.updateAbsensi);

router.delete("/:id", absensiController.deleteAbsensi);


module.exports = router;