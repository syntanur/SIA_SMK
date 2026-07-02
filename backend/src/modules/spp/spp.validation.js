const validateCreateSPP = (data) => {
  const errors = [];

  if (
    !data.tahun_ajaran ||
    data.tahun_ajaran.trim() === ""
  ) {
    errors.push("Tahun ajaran wajib diisi");
  }

  if (
    !data.nominal ||
    Number(data.nominal) <= 0
  ) {
    errors.push("Nominal SPP harus lebih dari 0");
  }

  if (
    !data.status ||
    data.status.trim() === ""
  ) {
    errors.push("Status wajib diisi");
  }

  return errors;
};

module.exports = {
  validateCreateSPP,
};