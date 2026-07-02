const express = require("express");
const router = express.Router();

const controller = require("./users.controller");

const {
  validateUser
} = require("./users.validation");

const authenticate = require("../../middleware/auth.middleware");
const authorize = require("../../middleware/role.middleware");


// GET semua user
router.get(
  "/",
  authenticate,
  controller.getAllUsers
);


// GET user berdasarkan ID
router.get(
  "/:id",
  authenticate,
  controller.getUserById
);


// POST tambah user
router.post(
  "/",
  authenticate,
  authorize(1),
  validateUser,
  controller.createUser
);


// PUT update user
router.put(
  "/:id",
  authenticate,
  authorize(1),
  validateUser,
  controller.updateUser
);


// DELETE user
router.delete(
  "/:id",
  authenticate,
  authorize(1),
  controller.deleteUser
);


module.exports = router;