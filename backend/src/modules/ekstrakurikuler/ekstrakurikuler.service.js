const pool = require("../../config/db");


// GET semua ekstrakurikuler
const getAllEkstrakurikuler = async () => {

    const result = await pool.query(`
        SELECT *
        FROM ekstrakurikuler
        ORDER BY id ASC
    `);

    return result.rows;
};


// GET ekstrakurikuler by ID
const getEkstrakurikulerById = async (id) => {

    const result = await pool.query(
        `
        SELECT *
        FROM ekstrakurikuler
        WHERE id = $1
        `,
        [id]
    );


    if (result.rows.length === 0) {
        throw new Error("Data ekstrakurikuler tidak ditemukan");
    }


    return result.rows[0];
};


const createEkstrakurikuler = async (data) => {

    const {
        nama_ekskul,
        guru_id,
        deskripsi,
        hari,
        jam_mulai,
        jam_selesai,
        tempat
    } = data;


    const result = await pool.query(
        `
        INSERT INTO ekstrakurikuler (
            nama_ekskul,
            guru_id,
            deskripsi,
            hari,
            jam_mulai,
            jam_selesai,
            tempat
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7)
        RETURNING *
        `,
        [
            nama_ekskul,
            guru_id,
            deskripsi,
            hari,
            jam_mulai,
            jam_selesai,
            tempat
        ]
    );


    return result.rows[0];
};


const updateEkstrakurikuler = async (id, data) => {

    const {
        nama_ekskul,
        guru_id,
        deskripsi,
        hari,
        jam_mulai,
        jam_selesai,
        tempat
    } = data;


    const result = await pool.query(
        `
        UPDATE ekstrakurikuler
        SET
            nama_ekskul = $1,
            guru_id = $2,
            deskripsi = $3,
            hari = $4,
            jam_mulai = $5,
            jam_selesai = $6,
            tempat = $7
        WHERE id = $8
        RETURNING *
        `,
        [
            nama_ekskul,
            guru_id,
            deskripsi,
            hari,
            jam_mulai,
            jam_selesai,
            tempat,
            id
        ]
    );


    if (result.rows.length === 0) {
        throw new Error("Data ekstrakurikuler tidak ditemukan");
    }


    return result.rows[0];
};

// DELETE ekstrakurikuler
const deleteEkstrakurikuler = async (id) => {

    const result = await pool.query(
        `
        DELETE FROM ekstrakurikuler
        WHERE id = $1
        RETURNING *
        `,
        [id]
    );


    if (result.rows.length === 0) {
        throw new Error("Data ekstrakurikuler tidak ditemukan");
    }


    return {
        message: "Data ekstrakurikuler berhasil dihapus"
    };
};


module.exports = {
    getAllEkstrakurikuler,
    getEkstrakurikulerById,
    createEkstrakurikuler,
    updateEkstrakurikuler,
    deleteEkstrakurikuler
};