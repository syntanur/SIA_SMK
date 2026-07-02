const express = require("express");

const router = express.Router();

const controller = require("./nilai.controller");

const {
    validateNilai
} = require("./nilai.validation");


// GET semua nilai
router.get(
    "/",
    controller.getAllNilai
);


// GET nilai by ID
router.get(
    "/:id",
    controller.getNilaiById
);


// POST tambah nilai
router.post(
    "/",
    validateNilai,
    controller.createNilai
);


// PUT update nilai
router.put(
    "/:id",
    validateNilai,
    controller.updateNilai
);


// DELETE nilai
router.delete(
    "/:id",
    controller.deleteNilai
);


module.exports = router;