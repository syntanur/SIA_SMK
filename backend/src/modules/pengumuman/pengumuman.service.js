const pool = require("../../config/db");


// GET semua pengumuman
const getAllPengumuman = async () => {

  const result = await pool.query(`
    SELECT *
    FROM pengumuman
    ORDER BY tanggal_publikasi DESC
  `);

  return result.rows;
};


// GET pengumuman by ID
const getPengumumanById = async (id) => {

  const result = await pool.query(
    `
    SELECT *
    FROM pengumuman
    WHERE id = $1
    `,
    [id]
  );

  if (result.rows.length === 0) {
    throw new Error("Data pengumuman tidak ditemukan");
  }

  return result.rows[0];
};


// POST tambah pengumuman
const createPengumuman = async (data) => {

  const {
    user_id,
    judul,
    isi,
    tanggal_publikasi,
    status
  } = data;


  const result = await pool.query(
    `
    INSERT INTO pengumuman (
      user_id,
      judul,
      isi,
      tanggal_publikasi,
      status
    )
    VALUES ($1,$2,$3,$4,$5)
    RETURNING *
    `,
    [
      user_id,
      judul,
      isi,
      tanggal_publikasi,
      status
    ]
  );

  return result.rows[0];
};


// PUT update pengumuman
const updatePengumuman = async (id, data) => {

  const {
    user_id,
    judul,
    isi,
    tanggal_publikasi,
    status
  } = data;


  const result = await pool.query(
    `
    UPDATE pengumuman
    SET
      user_id = $1,
      judul = $2,
      isi = $3,
      tanggal_publikasi = $4,
      status = $5
    WHERE id = $6
    RETURNING *
    `,
    [
      user_id,
      judul,
      isi,
      tanggal_publikasi,
      status,
      id
    ]
  );


  if (result.rows.length === 0) {
    throw new Error("Data pengumuman tidak ditemukan");
  }


  return result.rows[0];
};


// DELETE pengumuman
const deletePengumuman = async (id) => {

  const result = await pool.query(
    `
    DELETE FROM pengumuman
    WHERE id = $1
    RETURNING *
    `,
    [id]
  );


  if (result.rows.length === 0) {
    throw new Error("Data pengumuman tidak ditemukan");
  }


  return {
    message: "Data pengumuman berhasil dihapus"
  };
};


module.exports = {
  getAllPengumuman,
  getPengumumanById,
  createPengumuman,
  updatePengumuman,
  deletePengumuman
};