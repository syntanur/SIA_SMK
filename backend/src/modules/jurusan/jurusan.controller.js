const jurusanService = require("./jurusan.service");

const getAllJurusan = async (req, res) => {
  try {
    const data = await jurusanService.getAllJurusan();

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
const createJurusan = async (req, res) => {
  try {
    const data = await jurusanService.createJurusan(req.body);

    res.status(201).json({
      success: true,
      message: "Jurusan berhasil ditambahkan",
      data,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
const getJurusanById = async (req, res) => {
  try {
    const data = await jurusanService.getJurusanById(
      req.params.id
    );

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
const updateJurusan = async (req, res) => {
  try {
    const data = await jurusanService.updateJurusan(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Jurusan berhasil diupdate",
      data,
    });

  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};
const deleteJurusan = async (req, res) => {
  try {
    const data = await jurusanService.deleteJurusan(req.params.id);

    res.status(200).json({
      success: true,
      message: "Jurusan berhasil dihapus",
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
  getAllJurusan,
  createJurusan,
  getJurusanById,
  updateJurusan,
  deleteJurusan,
};