const validateCreateGuru = (data) => {
  const errors = [];

  const {
    username,
    password,
    nip,
    nama_lengkap,
    jenis_kelamin,
    tanggal_lahir,
  } = data;

  if (!username || username.trim() === "") {
    errors.push("Username wajib diisi");
  }

  if (!password || password.length < 6) {
    errors.push("Password minimal 6 karakter");
  }

  if (!nip || nip.trim() === "") {
    errors.push("NIP wajib diisi");
  }

  if (!nama_lengkap || nama_lengkap.trim() === "") {
    errors.push("Nama lengkap wajib diisi");
  }

  if (!["L", "P"].includes(jenis_kelamin)) {
    errors.push("Jenis kelamin hanya boleh L atau P");
  }

  if (!tanggal_lahir) {
    errors.push("Tanggal lahir wajib diisi");
  }

  return errors;
};

module.exports = {
  validateCreateGuru,
};