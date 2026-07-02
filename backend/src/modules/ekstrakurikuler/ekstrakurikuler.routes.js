const express = require("express");

const router = express.Router();

const controller = require("./ekstrakurikuler.controller");

const {
    validateEkstrakurikuler
} = require("./ekstrakurikuler.validation");


// GET semua
router.get("/", controller.getAllEkstrakurikuler);


// GET by ID
router.get("/:id", controller.getEkstrakurikulerById);


// POST
router.post(
    "/",
    validateEkstrakurikuler,
    controller.createEkstrakurikuler
);


// PUT
router.put(
    "/:id",
    validateEkstrakurikuler,
    controller.updateEkstrakurikuler
);


// DELETE
router.delete(
    "/:id",
    controller.deleteEkstrakurikuler
);


module.exports = router;