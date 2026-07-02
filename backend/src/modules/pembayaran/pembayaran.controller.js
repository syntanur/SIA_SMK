const pembayaranService = require("./pembayaran.service");


// GET semua pembayaran
const getAllPembayaran = async (req, res) => {
  try {

    const data = await pembayaranService.getAllPembayaran();

    res.status(200).json({
      success: true,
      data
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


// GET pembayaran by ID
const getPembayaranById = async (req, res) => {
  try {

    const data = await pembayaranService.getPembayaranById(req.params.id);

    res.status(200).json({
      success: true,
      data
    });

  } catch (error) {

    res.status(404).json({
      success: false,
      message: error.message
    });

  }
};


// POST pembayaran
const createPembayaran = async (req, res) => {
  try {

    const data = await pembayaranService.createPembayaran(req.body);

    res.status(201).json({
      success: true,
      message: "Pembayaran berhasil ditambahkan",
      data
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


// PUT pembayaran
const updatePembayaran = async (req, res) => {
  try {

    const data = await pembayaranService.updatePembayaran(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Pembayaran berhasil diperbarui",
      data
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


// DELETE pembayaran
const deletePembayaran = async (req, res) => {
  try {

    const result = await pembayaranService.deletePembayaran(req.params.id);

    res.status(200).json({
      success: true,
      message: result.message
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


module.exports = {
  getAllPembayaran,
  getPembayaranById,
  createPembayaran,
  updatePembayaran,
  deletePembayaran
};