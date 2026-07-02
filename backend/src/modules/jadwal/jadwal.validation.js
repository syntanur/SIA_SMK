const validateCreateJadwal = (data)=>{

  const errors = [];


  if(!data.kelas_id){
    errors.push("Kelas wajib dipilih");
  }


  if(!data.mapel_id){
    errors.push("Mata pelajaran wajib dipilih");
  }


  if(!data.guru_id){
    errors.push("Guru wajib dipilih");
  }


  if(!data.hari){
    errors.push("Hari wajib diisi");
  }


  if(!data.jam_mulai){
    errors.push("Jam mulai wajib diisi");
  }


  if(!data.jam_selesai){
    errors.push("Jam selesai wajib diisi");
  }


  return errors;
};


module.exports = {
  validateCreateJadwal
};