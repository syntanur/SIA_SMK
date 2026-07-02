const pool = require("../../config/db");


// GET semua jadwal
const getAllJadwal = async () => {

  const result = await pool.query(`
    SELECT
      jadwal.id,

      jadwal.kelas_id,
      jadwal.mapel_id,
      jadwal.guru_id,

      kelas.nama_kelas,

      mapel.kode_mapel,
      mapel.nama_mapel,

      guru.nama_lengkap AS nama_guru,

      jadwal.hari,
      jadwal.jam_mulai,
      jadwal.jam_selesai

    FROM jadwal

    JOIN kelas
      ON jadwal.kelas_id = kelas.id

    JOIN mapel
      ON jadwal.mapel_id = mapel.id

    JOIN guru
      ON jadwal.guru_id = guru.id

    ORDER BY jadwal.id ASC
  `);

  return result.rows;
};


// GET jadwal berdasarkan ID
const getJadwalById = async (id) => {

  const result = await pool.query(
    `
    SELECT *
    FROM jadwal
    WHERE id = $1
    `,
    [id]
  );


  if(result.rows.length === 0){
    throw new Error("Data jadwal tidak ditemukan");
  }


  return result.rows[0];
};


// POST jadwal
const createJadwal = async(data)=>{

  const {
    kelas_id,
    mapel_id,
    guru_id,
    hari,
    jam_mulai,
    jam_selesai
  } = data;


  const result = await pool.query(
    `
    INSERT INTO jadwal(
      kelas_id,
      mapel_id,
      guru_id,
      hari,
      jam_mulai,
      jam_selesai
    )
    VALUES($1,$2,$3,$4,$5,$6)
    RETURNING *
    `,
    [
      kelas_id,
      mapel_id,
      guru_id,
      hari,
      jam_mulai,
      jam_selesai
    ]
  );


  return result.rows[0];
};


// UPDATE jadwal
const updateJadwal = async(id, data)=>{


  const {
    kelas_id,
    mapel_id,
    guru_id,
    hari,
    jam_mulai,
    jam_selesai
  } = data;


  const result = await pool.query(
    `
    UPDATE jadwal
    SET
      kelas_id=$1,
      mapel_id=$2,
      guru_id=$3,
      hari=$4,
      jam_mulai=$5,
      jam_selesai=$6
    WHERE id=$7
    RETURNING *
    `,
    [
      kelas_id,
      mapel_id,
      guru_id,
      hari,
      jam_mulai,
      jam_selesai,
      id
    ]
  );


  if(result.rows.length === 0){
    throw new Error("Data jadwal tidak ditemukan");
  }


  return result.rows[0];
};


// DELETE jadwal
const deleteJadwal = async(id)=>{


  const result = await pool.query(
    `
    DELETE FROM jadwal
    WHERE id=$1
    RETURNING *
    `,
    [id]
  );


  if(result.rows.length === 0){
    throw new Error("Data jadwal tidak ditemukan");
  }


  return {
    message:"Data jadwal berhasil dihapus"
  };
};


module.exports = {
  getAllJadwal,
  getJadwalById,
  createJadwal,
  updateJadwal,
  deleteJadwal
};