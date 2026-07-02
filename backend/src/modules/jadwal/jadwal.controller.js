const jadwalService = require("./jadwal.service");
const jadwalValidation = require("./jadwal.validation");


const getAllJadwal = async(req,res)=>{
  try {

    const data = await jadwalService.getAllJadwal();

    return res.status(200).json({
      success:true,
      data
    });

  } catch(error){
    return res.status(500).json({
      success:false,
      message:error.message
    });
  }
};


const getJadwalById = async(req,res)=>{
  try{

    const data = await jadwalService.getJadwalById(req.params.id);

    return res.status(200).json({
      success:true,
      data
    });

  }catch(error){
    return res.status(404).json({
      success:false,
      message:error.message
    });
  }
};


const createJadwal = async(req,res)=>{

  try{

    const errors =
      jadwalValidation.validateCreateJadwal(req.body);


    if(errors.length > 0){
      return res.status(400).json({
        success:false,
        errors
      });
    }


    const data =
      await jadwalService.createJadwal(req.body);


    return res.status(201).json({
      success:true,
      message:"Jadwal berhasil ditambahkan",
      data
    });


  }catch(error){

    return res.status(500).json({
      success:false,
      message:error.message
    });

  }
};


const updateJadwal = async(req,res)=>{

  try{

    const data =
      await jadwalService.updateJadwal(
        req.params.id,
        req.body
      );


    return res.status(200).json({
      success:true,
      message:"Jadwal berhasil diperbarui",
      data
    });


  }catch(error){

    return res.status(500).json({
      success:false,
      message:error.message
    });

  }
};


const deleteJadwal = async(req,res)=>{

  try{

    const result =
      await jadwalService.deleteJadwal(req.params.id);


    return res.status(200).json({
      success:true,
      message:result.message
    });


  }catch(error){

    return res.status(500).json({
      success:false,
      message:error.message
    });

  }
};


module.exports = {
  getAllJadwal,
  getJadwalById,
  createJadwal,
  updateJadwal,
  deleteJadwal
};