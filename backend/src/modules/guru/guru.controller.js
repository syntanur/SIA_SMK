const guruService = require("./guru.service");
const guruValidation = require("./guru.validation");

const getAllGuru = async (req, res) => {
  try {
    const data = await guruService.getAllGuru();

    return res.status(200).json({
      success: true,
      data,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const getGuruById = async (req, res) => {
  try {
    const data = await guruService.getGuruById(req.params.id);

    return res.status(200).json({
      success: true,
      data,
    });

  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

const createGuru = async (req, res) => {
  try {

    const errors = guruValidation.validateCreateGuru(req.body);

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        errors,
      });
    }

    const data = await guruService.createGuru(req.body);

    return res.status(201).json({
      success: true,
      message: "Data guru berhasil ditambahkan",
      data,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateGuru = async (req, res) => {
  try {
    const data = await guruService.updateGuru(
      req.params.id,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Data guru berhasil diperbarui",
      data,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteGuru = async (req, res) => {
  try {
    const result = await guruService.deleteGuru(
      req.params.id
    );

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
  getAllGuru,
  getGuruById,
  createGuru,
  updateGuru,
  deleteGuru,
};