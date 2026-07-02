const validatePengumuman = (req, res, next) => {

  const {
    user_id,
    judul,
    isi,
    tanggal_publikasi,
    status
  } = req.body;


  if (
    !user_id ||
    !judul ||
    !isi ||
    !tanggal_publikasi ||
    !status
  ) {
    return res.status(400).json({
      success: false,
      message: "Data pengumuman harus lengkap"
    });
  }


  next();
};


module.exports = {
  validatePengumuman
};