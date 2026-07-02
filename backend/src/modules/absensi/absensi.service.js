const pool = require("../../config/db");

// GET semua absensi
const getAllAbsensi = async () => {
const result = await pool.query(`
SELECT
  absensi.id,

  absensi.siswa_id,
  absensi.jadwal_id,

  siswa.nis,
  siswa.nama_lengkap AS nama_siswa,

  kelas.nama_kelas,

  mapel.nama_mapel,

  guru.nama_lengkap AS nama_guru,

  absensi.tanggal,
  absensi.status,
  absensi.keterangan

FROM absensi

JOIN siswa
ON absensi.siswa_id = siswa.id

JOIN kelas
ON siswa.kelas_id = kelas.id

JOIN jadwal
ON absensi.jadwal_id = jadwal.id

JOIN mapel
ON jadwal.mapel_id = mapel.id

JOIN guru
ON jadwal.guru_id = guru.id

ORDER BY absensi.tanggal DESC
`);

  return result.rows;
};


// GET absensi by ID
const getAbsensiById = async (id) => {
  const result = await pool.query(
    "SELECT * FROM absensi WHERE id = $1",
    [id]
  );

  if (result.rows.length === 0) {
    throw new Error("Data absensi tidak ditemukan");
  }

  return result.rows[0];
};


// POST absensi
const createAbsensi = async (data) => {
  const {
    siswa_id,
    jadwal_id,
    tanggal,
    status,
    keterangan
  } = data;

  const result = await pool.query(
    `
    INSERT INTO absensi (
      siswa_id,
      jadwal_id,
      tanggal,
      status,
      keterangan
    )
    VALUES ($1,$2,$3,$4,$5)
    RETURNING *
    `,
    [
      siswa_id,
      jadwal_id,
      tanggal,
      status,
      keterangan
    ]
  );

  return result.rows[0];
};


// UPDATE absensi
const updateAbsensi = async (id, data) => {
  const {
    tanggal,
    status,
    keterangan
  } = data;

  const result = await pool.query(
    `
    UPDATE absensi
    SET
      tanggal = $1,
      status = $2,
      keterangan = $3
    WHERE id = $4
    RETURNING *
    `,
    [
      tanggal,
      status,
      keterangan,
      id
    ]
  );

  if (result.rows.length === 0) {
    throw new Error("Data absensi tidak ditemukan");
  }

  return result.rows[0];
};


// DELETE absensi
const deleteAbsensi = async (id) => {
  const result = await pool.query(
    `
    DELETE FROM absensi
    WHERE id = $1
    RETURNING *
    `,
    [id]
  );

  if (result.rows.length === 0) {
    throw new Error("Data absensi tidak ditemukan");
  }

  return {
    message: "Data absensi berhasil dihapus"
  };
};


module.exports = {
  getAllAbsensi,
  getAbsensiById,
  createAbsensi,
  updateAbsensi,
  deleteAbsensi
};