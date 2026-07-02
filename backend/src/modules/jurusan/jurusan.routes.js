const express = require("express");
const router = express.Router();

const jurusanController = require("./jurusan.controller");

router.get("/", jurusanController.getAllJurusan);
router.post("/", jurusanController.createJurusan);
router.get("/:id", jurusanController.getJurusanById);
router.put("/:id", jurusanController.updateJurusan);
router.delete("/:id", jurusanController.deleteJurusan);

module.exports = router;