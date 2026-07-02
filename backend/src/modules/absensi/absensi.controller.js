const absensiService = require("./absensi.service");
const absensiValidation = require("./absensi.validation");


const getAllAbsensi = async (req, res) => {
  try {

    const data =
      await absensiService.getAllAbsensi();

    return res.status(200).json({
      success: true,
      data
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


const getAbsensiById = async (req, res) => {
  try {

    const data =
      await absensiService.getAbsensiById(req.params.id);

    return res.status(200).json({
      success: true,
      data
    });

  } catch (error) {

    return res.status(404).json({
      success: false,
      message: error.message
    });

  }
};


const createAbsensi = async (req, res) => {
  try {

    const errors =
      absensiValidation.validateCreateAbsensi(req.body);

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        errors
      });
    }

    const data =
      await absensiService.createAbsensi(req.body);

    return res.status(201).json({
      success: true,
      message: "Absensi berhasil ditambahkan",
      data
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


const updateAbsensi = async (req, res) => {
  try {

    const data =
      await absensiService.updateAbsensi(
        req.params.id,
        req.body
      );

    return res.status(200).json({
      success: true,
      message: "Absensi berhasil diperbarui",
      data
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


const deleteAbsensi = async (req, res) => {
  try {

    const result =
      await absensiService.deleteAbsensi(req.params.id);

    return res.status(200).json({
      success: true,
      message: result.message
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


module.exports = {
  getAllAbsensi,
  getAbsensiById,
  createAbsensi,
  updateAbsensi,
  deleteAbsensi
};