const pool = require("../../config/db");

// GET semua mapel
const getAllMapel = async () => {
  const result = await pool.query(`
    SELECT *
    FROM mapel
    ORDER BY id ASC
  `);

  return result.rows;
};


// GET mapel by ID
const getMapelById = async (id) => {
  const result = await pool.query(
    `
    SELECT *
    FROM mapel
    WHERE id = $1
    `,
    [id]
  );

  if (result.rows.length === 0) {
    throw new Error("Data mata pelajaran tidak ditemukan");
  }

  return result.rows[0];
};


// POST tambah mapel
const createMapel = async (data) => {
  const {
    kode_mapel,
    nama_mapel,
  } = data;


  const result = await pool.query(
    `
    INSERT INTO mapel (
      kode_mapel,
      nama_mapel
    )
    VALUES ($1, $2)
    RETURNING *
    `,
    [
      kode_mapel,
      nama_mapel,
    ]
  );


  return result.rows[0];
};


// UPDATE mapel
const updateMapel = async (id, data) => {
  const {
    kode_mapel,
    nama_mapel,
  } = data;


  const result = await pool.query(
    `
    UPDATE mapel
    SET
      kode_mapel = $1,
      nama_mapel = $2
    WHERE id = $3
    RETURNING *
    `,
    [
      kode_mapel,
      nama_mapel,
      id,
    ]
  );


  if (result.rows.length === 0) {
    throw new Error("Data mata pelajaran tidak ditemukan");
  }


  return result.rows[0];
};


// DELETE mapel
const deleteMapel = async (id) => {

  const result = await pool.query(
    `
    DELETE FROM mapel
    WHERE id = $1
    RETURNING *
    `,
    [id]
  );


  if (result.rows.length === 0) {
    throw new Error("Data mata pelajaran tidak ditemukan");
  }


  return {
    message: "Data mata pelajaran berhasil dihapus",
  };
};


module.exports = {
  getAllMapel,
  getMapelById,
  createMapel,
  updateMapel,
  deleteMapel,
};