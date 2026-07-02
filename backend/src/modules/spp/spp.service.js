const pool = require("../../config/db");

// GET semua SPP
const getAllSPP = async () => {
  const result = await pool.query(`
    SELECT *
    FROM spp
    ORDER BY id ASC
  `);

  return result.rows;
};


// GET SPP by ID
const getSPPById = async (id) => {
  const result = await pool.query(
    "SELECT * FROM spp WHERE id = $1",
    [id]
  );

  if (result.rows.length === 0) {
    throw new Error("Data SPP tidak ditemukan");
  }

  return result.rows[0];
};


// POST tambah SPP
const createSPP = async (data) => {
  const {
    tahun_ajaran,
    nominal,
    status
  } = data;

  const result = await pool.query(
    `
    INSERT INTO spp (
      tahun_ajaran,
      nominal,
      status
    )
    VALUES ($1,$2,$3)
    RETURNING *
    `,
    [
      tahun_ajaran,
      nominal,
      status
    ]
  );

  return result.rows[0];
};


// PUT update SPP
const updateSPP = async (id, data) => {
  const {
    tahun_ajaran,
    nominal,
    status
  } = data;


  const result = await pool.query(
    `
    UPDATE spp
    SET
      tahun_ajaran = $1,
      nominal = $2,
      status = $3
    WHERE id = $4
    RETURNING *
    `,
    [
      tahun_ajaran,
      nominal,
      status,
      id
    ]
  );


  if (result.rows.length === 0) {
    throw new Error("Data SPP tidak ditemukan");
  }

  return result.rows[0];
};


// DELETE SPP
const deleteSPP = async (id) => {

  const result = await pool.query(
    `
    DELETE FROM spp
    WHERE id = $1
    RETURNING *
    `,
    [id]
  );


  if (result.rows.length === 0) {
    throw new Error("Data SPP tidak ditemukan");
  }


  return {
    message: "Data SPP berhasil dihapus"
  };
};


module.exports = {
  getAllSPP,
  getSPPById,
  createSPP,
  updateSPP,
  deleteSPP
};

