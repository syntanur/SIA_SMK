const express = require("express");
const router = express.Router();

const siswaController = require("./siswa.controller");
const authenticate = require("../../middleware/auth.middleware");

// GET semua siswa
router.get("/", siswaController.getAllSiswa);

// GET siswa berdasarkan ID
router.get("/:id", siswaController.getSiswaById);

// POST tambah siswa + buat akun login
router.post("/", siswaController.createSiswa);
router.put("/:id", siswaController.updateSiswa);
router.delete("/:id", siswaController.deleteSiswa);

module.exports = router;