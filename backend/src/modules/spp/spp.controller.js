const sppService = require("./spp.service");
const sppValidation = require("./spp.validation");

// GET semua SPP
const getAllSPP = async (req, res) => {
  try {
    const data = await sppService.getAllSPP();

    res.status(200).json({
      success: true,
      data
    });

  } catch(error) {
    res.status(500).json({
      success:false,
      message:error.message
    });
  }
};


// GET SPP by ID
const getSPPById = async (req,res)=>{
  try{

    const data = await sppService.getSPPById(req.params.id);

    res.status(200).json({
      success:true,
      data
    });

  }catch(error){

    res.status(404).json({
      success:false,
      message:error.message
    });
  }
};


// POST SPP
const createSPP = async (req,res)=>{
  try{

    const errors =
      sppValidation.validateCreateSPP(req.body);

    if(errors.length > 0){
      return res.status(400).json({
        success:false,
        errors
      });
    }

    const data =
      await sppService.createSPP(req.body);

    res.status(201).json({
      success:true,
      message:"SPP berhasil ditambahkan",
      data
    });

  }catch(error){
    res.status(500).json({
      success:false,
      message:error.message
    });
  }
};


// PUT SPP
const updateSPP = async (req,res)=>{
  try{

    const data = await sppService.updateSPP(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success:true,
      message:"SPP berhasil diperbarui",
      data
    });

  }catch(error){
    res.status(500).json({
      success:false,
      message:error.message
    });
  }
};


// DELETE SPP
const deleteSPP = async(req,res)=>{
  try{

    const result = await sppService.deleteSPP(req.params.id);

    res.status(200).json({
      success:true,
      message:result.message
    });

  }catch(error){

    res.status(500).json({
      success:false,
      message:error.message
    });
  }
};



module.exports = {
  getAllSPP,
  getSPPById,
  createSPP,
  updateSPP,
  deleteSPP
};