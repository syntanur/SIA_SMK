const pool = require("../../config/db");

// Ambil semua jurusan
const getAllJurusan = async () => {
  const result = await pool.query(
    "SELECT * FROM jurusan ORDER BY id ASC"
  );

  return result.rows;
};
const createJurusan = async (data) => {
  const { kode_jurusan, nama_jurusan } = data;

  const result = await pool.query(
    `
    INSERT INTO jurusan(kode_jurusan, nama_jurusan)
    VALUES($1, $2)
    RETURNING *
    `,
    [kode_jurusan, nama_jurusan]
  );

  return result.rows[0];
};
const getJurusanById = async (id) => {
  const result = await pool.query(
    "SELECT * FROM jurusan WHERE id = $1",
    [id]
  );

  if (result.rows.length === 0) {
    throw new Error("Jurusan tidak ditemukan");
  }

  return result.rows[0];
};
const updateJurusan = async (id, data) => {
  const { kode_jurusan, nama_jurusan } = data;

  const result = await pool.query(
    `
    UPDATE jurusan
    SET kode_jurusan = $1,
        nama_jurusan = $2
    WHERE id = $3
    RETURNING *
    `,
    [kode_jurusan, nama_jurusan, id]
  );

  if (result.rows.length === 0) {
    throw new Error("Jurusan tidak ditemukan");
  }

  return result.rows[0];
};
const deleteJurusan = async (id) => {
  const result = await pool.query(
    `
    DELETE FROM jurusan
    WHERE id = $1
    RETURNING *
    `,
    [id]
  );

  if (result.rows.length === 0) {
    throw new Error("Jurusan tidak ditemukan");
  }

  return result.rows[0];
};

module.exports = {
  getAllJurusan,
  createJurusan,
  getJurusanById,
  updateJurusan,
  deleteJurusan,
};