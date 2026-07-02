const pool = require("../../config/db");
const bcrypt = require("bcrypt");

// GET semua user
const getAllUsers = async () => {

    const result = await pool.query(`
        SELECT 
            id,
            username,
            role_id,
            created_at
        FROM users
        ORDER BY id ASC
    `);

    return result.rows;
};


// GET user berdasarkan ID
const getUserById = async (id) => {

    const result = await pool.query(`
        SELECT 
            id,
            username,
            role_id,
            created_at
        FROM users
        WHERE id = $1
    `, [id]);

    if (result.rows.length === 0) {
        throw new Error("User tidak ditemukan");
    }

    return result.rows[0];
};


// DELETE user
const deleteUser = async (id) => {

    const result = await pool.query(`
        DELETE FROM users
        WHERE id = $1
        RETURNING id, username
    `, [id]);


    if (result.rows.length === 0) {
        throw new Error("User tidak ditemukan");
    }

    return result.rows[0];
};
// POST tambah user
const createUser = async (data) => {

    const {
        username,
        password,
        role_id
    } = data;


    const checkUser = await pool.query(
        `
        SELECT * FROM users
        WHERE username = $1
        `,
        [username]
    );


    if (checkUser.rows.length > 0) {
        throw new Error("Username sudah digunakan");
    }


    const hashedPassword = await bcrypt.hash(password, 10);


    const result = await pool.query(
        `
        INSERT INTO users (
            username,
            password,
            role_id
        )
        VALUES ($1, $2, $3)
        RETURNING id, username, role_id, created_at
        `,
        [
            username,
            hashedPassword,
            role_id
        ]
    );


    return result.rows[0];
};
// PUT update user
const updateUser = async (id, data) => {

    const {
        username,
        password,
        role_id
    } = data;


    const hashedPassword = await bcrypt.hash(password, 10);


    const result = await pool.query(
        `
        UPDATE users
        SET
            username = $1,
            password = $2,
            role_id = $3
        WHERE id = $4
        RETURNING id, username, role_id
        `,
        [
            username,
            hashedPassword,
            role_id,
            id
        ]
    );


    if (result.rows.length === 0) {
        throw new Error("User tidak ditemukan");
    }


    return result.rows[0];
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};