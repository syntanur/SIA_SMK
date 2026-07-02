const pool = require("../../config/db");

const getAllKelas = async () => {
  const result = await pool.query(`
    SELECT 
      kelas.id,
      kelas.nama_kelas,
      kelas.tingkat,
      jurusan.kode_jurusan,
      jurusan.nama_jurusan,
      kelas.created_at
    FROM kelas
    JOIN jurusan
      ON kelas.jurusan_id = jurusan.id
    ORDER BY kelas.id ASC
  `);

  return result.rows;
};
const createKelas = async (data) => {
  const { nama_kelas, tingkat, jurusan_id } = data;

  const result = await pool.query(
    `
    INSERT INTO kelas (nama_kelas, tingkat, jurusan_id)
    VALUES ($1, $2, $3)
    RETURNING *
    `,
    [nama_kelas, tingkat, jurusan_id]
  );

  return result.rows[0];
};
const getKelasById = async (id) => {
  const result = await pool.query(
    `
    SELECT 
      kelas.id,
      kelas.nama_kelas,
      kelas.tingkat,
      jurusan.id AS jurusan_id,
      jurusan.kode_jurusan,
      jurusan.nama_jurusan,
      kelas.created_at
    FROM kelas
    JOIN jurusan
      ON kelas.jurusan_id = jurusan.id
    WHERE kelas.id = $1
    `,
    [id]
  );

  if (result.rows.length === 0) {
    throw new Error("Kelas tidak ditemukan");
  }

  return result.rows[0];
};
const updateKelas = async (id, data) => {
  const { nama_kelas, tingkat, jurusan_id } = data;

  const result = await pool.query(
    `
    UPDATE kelas
    SET 
      nama_kelas = $1,
      tingkat = $2,
      jurusan_id = $3
    WHERE id = $4
    RETURNING *
    `,
    [nama_kelas, tingkat, jurusan_id, id]
  );

  if (result.rows.length === 0) {
    throw new Error("Kelas tidak ditemukan");
  }

  return result.rows[0];
};
const deleteKelas = async (id) => {
  const result = await pool.query(
    `
    DELETE FROM kelas
    WHERE id = $1
    RETURNING *
    `,
    [id]
  );

  if (result.rows.length === 0) {
    throw new Error("Kelas tidak ditemukan");
  }

  return result.rows[0];
};

module.exports = {
  getAllKelas,
  createKelas,
  getKelasById,
  updateKelas,
  deleteKelas,
};