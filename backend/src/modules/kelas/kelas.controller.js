const kelasService = require("./kelas.service");

const getAllKelas = async (req, res) => {
  try {
    const data = await kelasService.getAllKelas();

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
const createKelas = async (req, res) => {
  try {
    const data = await kelasService.createKelas(req.body);

    res.status(201).json({
      success: true,
      message: "Kelas berhasil ditambahkan",
      data,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
const getKelasById = async (req, res) => {
  try {
    const data = await kelasService.getKelasById(req.params.id);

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
const updateKelas = async (req, res) => {
  try {
    const data = await kelasService.updateKelas(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Kelas berhasil diupdate",
      data,
    });

  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};
const deleteKelas = async (req, res) => {
  try {
    const data = await kelasService.deleteKelas(req.params.id);

    res.status(200).json({
      success: true,
      message: "Kelas berhasil dihapus",
      data,
    });

  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getAllKelas,
  createKelas,
  getKelasById,
  updateKelas,
  deleteKelas,
};