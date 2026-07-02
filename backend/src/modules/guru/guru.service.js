const pool = require("../../config/db");
const bcrypt = require("bcryptjs");

const getAllGuru = async () => {
  const result = await pool.query(`
    SELECT
      guru.id,
      guru.nip,
      guru.nama_lengkap,
      guru.jenis_kelamin,
      guru.nomor_hp,
      guru.alamat,
      guru.foto,
      users.username
    FROM guru
    JOIN users
      ON guru.user_id = users.id
    ORDER BY guru.id ASC
  `);

  return result.rows;
};

const getGuruById = async (id) => {
  const result = await pool.query(
    `
    SELECT
      guru.id,
      guru.nip,
      guru.nama_lengkap,
      guru.jenis_kelamin,
      guru.tempat_lahir,
      guru.tanggal_lahir,
      guru.nomor_hp,
      guru.alamat,
      guru.foto,
      users.username
    FROM guru
    JOIN users
      ON guru.user_id = users.id
    WHERE guru.id = $1
    `,
    [id]
  );

  if (result.rows.length === 0) {
    throw new Error("Data guru tidak ditemukan");
  }

  return result.rows[0];
};

const createGuru = async (data) => {
  const client = await pool.connect();

  try {
    // Mulai transaction
    await client.query("BEGIN");

    const {
      username,
      password,
      nip,
      nama_lengkap,
      jenis_kelamin,
      tempat_lahir,
      tanggal_lahir,
      alamat,
      nomor_hp,
      foto,
    } = data;

    // Cari role guru
    const roleResult = await client.query(
      "SELECT id FROM roles WHERE name = $1",
      ["guru"]
    );

    if (roleResult.rows.length === 0) {
      throw new Error("Role guru tidak ditemukan");
    }

    const role_id = roleResult.rows[0].id;

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Simpan akun users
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

    // Simpan biodata guru
    const guruResult = await client.query(
      `
      INSERT INTO guru (
        user_id,
        nip,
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
        $6, $7, $8, $9
      )
      RETURNING *
      `,
      [
        user_id,
        nip,
        nama_lengkap,
        jenis_kelamin,
        tempat_lahir,
        tanggal_lahir,
        alamat,
        nomor_hp,
        foto,
      ]
    );

    // Simpan perubahan
    await client.query("COMMIT");

    return guruResult.rows[0];

  } catch (error) {

    // Batalkan jika gagal
    await client.query("ROLLBACK");
    throw error;

  } finally {
    // Tutup koneksi
    client.release();
  }
};

const updateGuru = async (id, data) => {
  const {
    nip,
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
    UPDATE guru
    SET
      nip = $1,
      nama_lengkap = $2,
      jenis_kelamin = $3,
      tempat_lahir = $4,
      tanggal_lahir = $5,
      alamat = $6,
      nomor_hp = $7,
      foto = $8
    WHERE id = $9
    RETURNING *
    `,
    [
      nip,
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
    throw new Error("Data guru tidak ditemukan");
  }

  return result.rows[0];
};

const deleteGuru = async (id) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      "SELECT user_id FROM guru WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      throw new Error("Data guru tidak ditemukan");
    }

    const user_id = result.rows[0].user_id;

    await client.query(
      "DELETE FROM guru WHERE id = $1",
      [id]
    );

    await client.query(
      "DELETE FROM users WHERE id = $1",
      [user_id]
    );

    await client.query("COMMIT");

    return {
      message: "Data guru berhasil dihapus",
    };

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;

  } finally {
    client.release();
  }
};

module.exports = {
  getAllGuru,
  getGuruById,
  createGuru,
  updateGuru,
  deleteGuru,
};