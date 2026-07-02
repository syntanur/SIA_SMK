const express = require("express");

const router = express.Router();

const jadwalController =
require("./jadwal.controller");


router.get("/", jadwalController.getAllJadwal);

router.get("/:id", jadwalController.getJadwalById);

router.post("/", jadwalController.createJadwal);

router.put("/:id", jadwalController.updateJadwal);

router.delete("/:id", jadwalController.deleteJadwal);


module.exports = router;