const pool = require("../../config/db");
const bcrypt = require("bcryptjs");

const getAllSiswa = async () => {
  const result = await pool.query(`
    SELECT
      siswa.id,
      siswa.nis,
      siswa.nisn,
      siswa.nama_lengkap,
      siswa.jenis_kelamin,
      kelas.nama_kelas,
      jurusan.nama_jurusan
    FROM siswa
    JOIN kelas
      ON siswa.kelas_id = kelas.id
    JOIN jurusan
      ON kelas.jurusan_id = jurusan.id
    ORDER BY siswa.id ASC
  `);

  return result.rows;
};
const getSiswaById = async (id) => {
  const result = await pool.query(
    `
    SELECT
      siswa.id,
      siswa.nis,
      siswa.nisn,
      siswa.nama_lengkap,
      siswa.jenis_kelamin,
      siswa.tempat_lahir,
      siswa.tanggal_lahir,
      siswa.alamat,
      siswa.nomor_hp,
      siswa.foto,
      kelas.id AS kelas_id,
      kelas.nama_kelas,
      jurusan.nama_jurusan
    FROM siswa
    JOIN kelas
      ON siswa.kelas_id = kelas.id
    JOIN jurusan
      ON kelas.jurusan_id = jurusan.id
    WHERE siswa.id = $1
    `,
    [id]
  );

  if (result.rows.length === 0) {
    throw new Error("Data siswa tidak ditemukan");
  }

  return result.rows[0];
};

const createSiswa = async (data) => {
  const client = await pool.connect();

  try {
    // Mulai transaction
    await client.query("BEGIN");

    const {
      username,
      password,
      kelas_id,
      nis,
      nisn,
      nama_lengkap,
      jenis_kelamin,
      tempat_lahir,
      tanggal_lahir,
      alamat,
      nomor_hp,
      foto,
    } = data;

    // 1. Cari role siswa
    const roleResult = await client.query(
      "SELECT id FROM roles WHERE name = $1",
      ["siswa"]
    );

    if (roleResult.rows.length === 0) {
      throw new Error("Role siswa tidak ditemukan");
    }

    const role_id = roleResult.rows[0].id;

    // 2. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const cekUsername = await client.query(
  `
  SELECT id
  FROM users
  WHERE username = $1
  `,
  [username]
);

if (cekUsername.rows.length > 0) {
  throw new Error(
    "Username sudah digunakan"
  );
}
    // 3. Simpan ke tabel users
    const userResult = await client.query(
      `
      INSERT INTO users (
        role_id,
        username,
        password
      )
      VALUES ($1, $2, $3)
      RETURNING id
      `,
      [
        role_id,
        username,
        hashedPassword,
      ]
    );

    const user_id = userResult.rows[0].id;

    // 4. Simpan biodata siswa
    const siswaResult = await client.query(
      `
      INSERT INTO siswa (
        user_id,
        kelas_id,
        nis,
        nisn,
        nama_lengkap,
        jenis_kelamin,
        tempat_lahir,
        tanggal_lahir,
        alamat,
        nomor_hp,
        foto
      )
      VALUES (
        $1, $2, $3, $4, $5,
        $6, $7, $8, $9, $10, $11
      )
      RETURNING *
      `,
      [
        user_id,
        kelas_id,
        nis,
        nisn,
        nama_lengkap,
        jenis_kelamin,
        tempat_lahir,
        tanggal_lahir,
        alamat,
        nomor_hp,
        foto,
      ]
    );

    // Jika semua berhasil
    await client.query("COMMIT");

    return siswaResult.rows[0];

  } catch (error) {
    // Jika gagal, batalkan semua perubahan
    await client.query("ROLLBACK");

    throw error;

  } finally {
    // Lepaskan koneksi
    client.release();
  }
};

const updateSiswa = async (id, data) => {

  const {
    kelas_id,
    nis,
    nisn,
    nama_lengkap,
    jenis_kelamin,
    tempat_lahir,
    tanggal_lahir,
    alamat,
    nomor_hp,
    foto,
  } = data;


  const result = await pool.query(
    `
    UPDATE siswa
    SET
      kelas_id = $1,
      nis = $2,
      nisn = $3,
      nama_lengkap = $4,
      jenis_kelamin = $5,
      tempat_lahir = $6,
      tanggal_lahir = $7,
      alamat = $8,
      nomor_hp = $9,
      foto = $10
    WHERE id = $11
    RETURNING *
    `,
    [
      kelas_id,
      nis,
      nisn,
      nama_lengkap,
      jenis_kelamin,
      tempat_lahir,
      tanggal_lahir,
      alamat,
      nomor_hp,
      foto,
      id,
    ]
  );


  if (result.rows.length === 0) {
    throw new Error("Data siswa tidak ditemukan");
  }


  return result.rows[0];
};

const deleteSiswa = async (id) => {
  const client = await pool.connect();

  try {
    // Mulai transaction
    await client.query("BEGIN");

    // Cari siswa berdasarkan ID
    const siswaResult = await client.query(
      `
      SELECT user_id
      FROM siswa
      WHERE id = $1
      `,
      [id]
    );

    if (siswaResult.rows.length === 0) {
      throw new Error("Data siswa tidak ditemukan");
    }

    const user_id = siswaResult.rows[0].user_id;

    // Hapus data siswa
    await client.query(
      `
      DELETE FROM siswa
      WHERE id = $1
      `,
      [id]
    );

    // Hapus akun login user
    await client.query(
      `
      DELETE FROM users
      WHERE id = $1
      `,
      [user_id]
    );

    // Simpan perubahan
    await client.query("COMMIT");

    return {
      message: "Data siswa berhasil dihapus",
    };

  } catch (error) {

    // Batalkan jika gagal
    await client.query("ROLLBACK");
    throw error;

  } finally {

    // Tutup koneksi
    client.release();
  }
};

module.exports = {
  getAllSiswa,
  getSiswaById,
  createSiswa,
  updateSiswa,
  deleteSiswa,
};