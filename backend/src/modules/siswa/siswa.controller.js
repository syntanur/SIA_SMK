const siswaService = require("./siswa.service");
const siswaValidation = require("./siswa.validation");

const getAllSiswa = async (req, res) => {
  try {
    const data = await siswaService.getAllSiswa();

    res.status(200).json({
      success: true,
      data,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const getSiswaById = async (req, res) => {
  try {
    const data = await siswaService.getSiswaById(req.params.id);

    res.status(200).json({
      success: true,
      data,
    });

  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

const createSiswa = async (req, res) => {
  try {

    // Validasi input
    const errors = siswaValidation.validateCreateSiswa(req.body);

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        errors,
      });
    }

    // Simpan siswa
    const data = await siswaService.createSiswa(req.body);

    return res.status(201).json({
      success: true,
      message: "Data siswa berhasil ditambahkan",
      data,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const updateSiswa = async (req, res) => {
  try {

    const data = await siswaService.updateSiswa(
      req.params.id,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Data siswa berhasil diperbarui",
      data,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const deleteSiswa = async (req, res) => {
  try {

    const result = await siswaService.deleteSiswa(req.params.id);

    return res.status(200).json({
      success: true,
      message: result.message,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  getAllSiswa,
  getSiswaById,
  createSiswa,
  updateSiswa,
  deleteSiswa,
};