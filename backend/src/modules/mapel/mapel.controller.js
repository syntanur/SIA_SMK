const mapelService = require("./mapel.service");
const mapelValidation = require("./mapel.validation");


const getAllMapel = async (req, res) => {
  try {

    const data = await mapelService.getAllMapel();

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


const getMapelById = async (req, res) => {
  try {

    const data = await mapelService.getMapelById(req.params.id);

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


const createMapel = async (req, res) => {
  try {

    const errors = mapelValidation.validateCreateMapel(req.body);

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        errors,
      });
    }


    const data = await mapelService.createMapel(req.body);


    return res.status(201).json({
      success: true,
      message: "Data mata pelajaran berhasil ditambahkan",
      data,
    });


  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


const updateMapel = async (req, res) => {
  try {

    const data = await mapelService.updateMapel(
      req.params.id,
      req.body
    );


    return res.status(200).json({
      success: true,
      message: "Data mata pelajaran berhasil diperbarui",
      data,
    });


  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


const deleteMapel = async (req, res) => {
  try {

    const result = await mapelService.deleteMapel(req.params.id);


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
  getAllMapel,
  getMapelById,
  createMapel,
  updateMapel,
  deleteMapel,
};