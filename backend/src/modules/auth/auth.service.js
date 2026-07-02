const pool = require("../../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (data) => {
  const { username, password, role_id } = data;

  const checkUser = await pool.query(
    "SELECT * FROM users WHERE username = $1",
    [username]
  );

  if (checkUser.rows.length > 0) {
    throw new Error("Username sudah digunakan");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `INSERT INTO users (username, password, role_id)
     VALUES ($1, $2, $3)
     RETURNING id, username, role_id`,
    [username, hashedPassword, role_id]
  );

  return result.rows[0];
};

const login = async (data) => {
  const { username, password } = data;

  // Cari user berdasarkan username
  const result = await pool.query(
    `SELECT * FROM users WHERE username = $1`,
    [username]
  );

  const user = result.rows[0];

  if (!user) {
    throw new Error("Username tidak ditemukan");
  }

  // Cek password
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Password salah");
  }

  // Buat token JWT
  const token = jwt.sign(
    {
      id: user.id,
      role_id: user.role_id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    }
  );

  return {
    token,
    user: {
      id: user.id,
      username: user.username,
      role_id: user.role_id,
    },
  };
};

module.exports = {
  register,
  login,
};