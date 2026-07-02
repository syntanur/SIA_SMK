const validateCreateMapel = (data) => {
  const errors = [];


  if (!data.kode_mapel || data.kode_mapel.trim() === "") {
    errors.push("Kode mata pelajaran wajib diisi");
  }


  if (!data.nama_mapel || data.nama_mapel.trim() === "") {
    errors.push("Nama mata pelajaran wajib diisi");
  }


  return errors;
};


module.exports = {
  validateCreateMapel,
};