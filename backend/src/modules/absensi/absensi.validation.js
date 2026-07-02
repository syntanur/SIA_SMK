const validateCreateAbsensi = (data) => {
  const errors = [];

  if (!data.siswa_id) {
    errors.push("Siswa wajib dipilih");
  }

  if (!data.jadwal_id) {
    errors.push("Jadwal wajib dipilih");
  }

  if (!data.tanggal) {
    errors.push("Tanggal wajib diisi");
  }

  if (
    !["Hadir", "Izin", "Sakit", "Alfa"]
      .includes(data.status)
  ) {
    errors.push(
      "Status harus Hadir, Izin, Sakit, atau Alfa"
    );
  }

  return errors;
};


module.exports = {
  validateCreateAbsensi
};