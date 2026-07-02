const express = require("express");

const router = express.Router();

const dashboardController =
    require("./dashboard.controller");


router.get(
    "/statistics",
    dashboardController.getStatistics
);
router.get(
    "/keuangan",
    dashboardController.getKeuanganStatistics
);
router.get(
    "/akademik",
    dashboardController.getAkademikStatistics
);
module.exports = router;