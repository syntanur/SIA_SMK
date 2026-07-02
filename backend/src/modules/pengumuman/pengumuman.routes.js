const express = require("express");

const router = express.Router();

const controller = require("./pengumuman.controller");

const {
  validatePengumuman
} = require("./pengumuman.validation");


// GET
router.get("/", controller.getAllPengumuman);


// GET by ID
router.get("/:id", controller.getPengumumanById);


// POST
router.post(
  "/",
  validatePengumuman,
  controller.createPengumuman
);


// PUT
router.put(
  "/:id",
  validatePengumuman,
  controller.updatePengumuman
);


// DELETE
router.delete(
  "/:id",
  controller.deletePengumuman
);


module.exports = router;