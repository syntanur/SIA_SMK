const express = require("express");
const router = express.Router();

const guruController = require("./guru.controller");

// GET semua guru
router.get("/", guruController.getAllGuru);

// GET guru berdasarkan ID
router.get("/:id", guruController.getGuruById);

// POST tambah guru + buat akun login
router.post("/", guruController.createGuru);
router.put("/:id", guruController.updateGuru);
router.delete("/:id", guruController.deleteGuru);

module.exports = router;