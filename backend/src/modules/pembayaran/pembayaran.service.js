const pool = require("../../config/db");


const getAllPembayaran = async () => {
  const result = await pool.query(`
    SELECT
      pembayaran.id,
      siswa.nis,
      siswa.nama_lengkap AS nama_siswa,
      spp.tahun_ajaran,

      pembayaran.bulan,
      pembayaran.tanggal_bayar,
      pembayaran.jumlah_bayar,
      pembayaran.status,
      pembayaran.metode_pembayaran,
      pembayaran.keterangan,
      pembayaran.created_at

    FROM pembayaran

    JOIN siswa
      ON pembayaran.siswa_id = siswa.id

    JOIN spp
      ON pembayaran.spp_id = spp.id

    ORDER BY pembayaran.created_at DESC
  `);

  return result.rows;
};


// GET pembayaran berdasarkan ID
const getPembayaranById = async (id) => {

  const result = await pool.query(
    `
    SELECT * 
    FROM pembayaran
    WHERE id = $1
    `,
    [id]
  );


  if(result.rows.length === 0){
    throw new Error("Data pembayaran tidak ditemukan");
  }

  return result.rows[0];
};


const createPembayaran = async (data) => {

  const {
    siswa_id,
    spp_id,
    bulan,
    tanggal_bayar,
    jumlah_bayar,
    status,
    metode_pembayaran,
    keterangan
  } = data;


  const result = await pool.query(
    `
    INSERT INTO pembayaran (
      siswa_id,
      spp_id,
      bulan,
      tanggal_bayar,
      jumlah_bayar,
      status,
      metode_pembayaran,
      keterangan
    )
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
    RETURNING *
    `,
    [
      siswa_id,
      spp_id,
      bulan,
      tanggal_bayar,
      jumlah_bayar,
      status,
      metode_pembayaran,
      keterangan
    ]
  );

  return result.rows[0];
};

const updatePembayaran = async (id, data) => {

  const {
    bulan,
    tanggal_bayar,
    jumlah_bayar,
    status,
    metode_pembayaran,
    keterangan
  } = data;


  const result = await pool.query(
    `
    UPDATE pembayaran
    SET
      bulan = $1,
      tanggal_bayar = $2,
      jumlah_bayar = $3,
      status = $4,
      metode_pembayaran = $5,
      keterangan = $6
    WHERE id = $7
    RETURNING *
    `,
    [
      bulan,
      tanggal_bayar,
      jumlah_bayar,
      status,
      metode_pembayaran,
      keterangan,
      id
    ]
  );


  if(result.rows.length === 0){
    throw new Error("Data pembayaran tidak ditemukan");
  }


  return result.rows[0];
};


// DELETE pembayaran
const deletePembayaran = async (id) => {

  const result = await pool.query(
    `
    DELETE FROM pembayaran
    WHERE id = $1
    RETURNING *
    `,
    [id]
  );


  if(result.rows.length === 0){
    throw new Error("Data pembayaran tidak ditemukan");
  }


  return {
    message: "Data pembayaran berhasil dihapus"
  };
};



module.exports = {
  getAllPembayaran,
  getPembayaranById,
  createPembayaran,
  updatePembayaran,
  deletePembayaran
};