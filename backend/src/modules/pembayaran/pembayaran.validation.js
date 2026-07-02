const validatePembayaran = (req, res, next) => {
  const {
    siswa_id,
    spp_id,
    bulan,
    tanggal_bayar,
    jumlah_bayar,
    status
  } = req.body;

  if (
    !siswa_id ||
    !spp_id ||
    !bulan ||
    !tanggal_bayar ||
    !jumlah_bayar ||
    !status
  ) {
    return res.status(400).json({
      success: false,
      message: "Data pembayaran harus lengkap"
    });
  }

  next();
};

module.exports = {
  validatePembayaran
};