const pengumumanService = require("./pengumuman.service");


// GET semua
const getAllPengumuman = async (req, res) => {
  try {

    const data = await pengumumanService.getAllPengumuman();

    res.json({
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


// GET by ID
const getPengumumanById = async (req, res) => {

  try {

    const data = await pengumumanService.getPengumumanById(
      req.params.id
    );

    res.json({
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


// POST
const createPengumuman = async (req, res) => {

  try {

    const data = await pengumumanService.createPengumuman(
      req.body
    );


    res.status(201).json({
      success: true,
      message: "Pengumuman berhasil ditambahkan",
      data
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};


// PUT
const updatePengumuman = async (req, res) => {

  try {

    const data = await pengumumanService.updatePengumuman(
      req.params.id,
      req.body
    );


    res.json({
      success: true,
      message: "Pengumuman berhasil diperbarui",
      data
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};


// DELETE
const deletePengumuman = async (req, res) => {

  try {

    await pengumumanService.deletePengumuman(
      req.params.id
    );


    res.json({
      success: true,
      message: "Pengumuman berhasil dihapus"
    });


  } catch (error) {

    res.status(404).json({
      success: false,
      message: error.message
    });

  }

};


module.exports = {
  getAllPengumuman,
  getPengumumanById,
  createPengumuman,
  updatePengumuman,
  deletePengumuman
};