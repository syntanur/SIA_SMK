const validateCreateSiswa = (data) => {
  const errors = [];

  const {
    username,
    password,
    kelas_id,
    nis,
    nisn,
    nama_lengkap,
    jenis_kelamin,
    tanggal_lahir,
  } = data;

  // Username
  if (!username || username.trim() === "") {
    errors.push("Username wajib diisi");
  }

  // Password
  if (!password || password.length < 6) {
    errors.push("Password minimal 6 karakter");
  }

  // Kelas
  if (!kelas_id) {
    errors.push("Kelas wajib dipilih");
  }

  // NIS
  if (!nis || nis.trim() === "") {
    errors.push("NIS wajib diisi");
  }

  // NISN
  if (!nisn || nisn.trim() === "") {
    errors.push("NISN wajib diisi");
  }

  // Nama lengkap
  if (!nama_lengkap || nama_lengkap.trim() === "") {
    errors.push("Nama lengkap wajib diisi");
  }

  // Jenis kelamin
  if (!["L", "P"].includes(jenis_kelamin)) {
    errors.push("Jenis kelamin hanya boleh L atau P");
  }

  // Tanggal lahir
  if (!tanggal_lahir) {
    errors.push("Tanggal lahir wajib diisi");
  }

  return errors;
};

module.exports = {
  validateCreateSiswa,
};