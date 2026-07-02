const express = require("express");

const router = express.Router();

const pembayaranController = require("./pembayaran.controller");
const {
  validatePembayaran
} = require("./pembayaran.validation");


router.get("/", pembayaranController.getAllPembayaran);

router.get("/:id", pembayaranController.getPembayaranById);
console.log(validatePembayaran);
router.post(
  "/",
  validatePembayaran,
  pembayaranController.createPembayaran
);

router.put(
  "/:id",
  validatePembayaran,
  pembayaranController.updatePembayaran
);

router.delete(
  "/:id",
  pembayaranController.deletePembayaran
);


module.exports = router;