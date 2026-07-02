const pool = require("../../config/db");


// GET semua nilai
const getAllNilai = async () => {
    const result = await pool.query(`
        SELECT
            n.*,
            s.nama_lengkap AS nama_siswa,
            m.nama_mapel,
            g.nama_lengkap AS nama_guru
        FROM nilai n
        JOIN siswa s ON n.siswa_id = s.id
        JOIN mapel m ON n.mapel_id = m.id
        JOIN guru g ON n.guru_id = g.id
        ORDER BY n.id DESC
    `);

    return result.rows;
};


// GET nilai berdasarkan ID
const getNilaiById = async (id) => {
    const result = await pool.query(
        `
        SELECT *
        FROM nilai
        WHERE id = $1
        `,
        [id]
    );

    if (result.rows.length === 0) {
        throw new Error("Data nilai tidak ditemukan");
    }

    return result.rows[0];
};


// POST nilai
const createNilai = async (data) => {
    const {
        siswa_id,
        mapel_id,
        guru_id,
        nilai_tugas,
        nilai_uts,
        nilai_uas,
        semester,
        tahun_ajaran
    } = data;

    const nilai_akhir =
        (
            Number(nilai_tugas) +
            Number(nilai_uts) +
            Number(nilai_uas)
        ) / 3;

    const result = await pool.query(
        `
        INSERT INTO nilai (
            siswa_id,
            mapel_id,
            guru_id,
            nilai_tugas,
            nilai_uts,
            nilai_uas,
            nilai_akhir,
            semester,
            tahun_ajaran
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
        RETURNING *
        `,
        [
            siswa_id,
            mapel_id,
            guru_id,
            nilai_tugas,
            nilai_uts,
            nilai_uas,
            nilai_akhir,
            semester,
            tahun_ajaran
        ]
    );

    return result.rows[0];
};


// PUT nilai
const updateNilai = async (id, data) => {
    const {
        siswa_id,
        mapel_id,
        guru_id,
        nilai_tugas,
        nilai_uts,
        nilai_uas,
        semester,
        tahun_ajaran
    } = data;

    const nilai_akhir =
        (
            Number(nilai_tugas) +
            Number(nilai_uts) +
            Number(nilai_uas)
        ) / 3;

    const result = await pool.query(
        `
        UPDATE nilai
        SET
            siswa_id = $1,
            mapel_id = $2,
            guru_id = $3,
            nilai_tugas = $4,
            nilai_uts = $5,
            nilai_uas = $6,
            nilai_akhir = $7,
            semester = $8,
            tahun_ajaran = $9
        WHERE id = $10
        RETURNING *
        `,
        [
            siswa_id,
            mapel_id,
            guru_id,
            nilai_tugas,
            nilai_uts,
            nilai_uas,
            nilai_akhir,
            semester,
            tahun_ajaran,
            id
        ]
    );

    if (result.rows.length === 0) {
        throw new Error("Data nilai tidak ditemukan");
    }

    return result.rows[0];
};


// DELETE nilai
const deleteNilai = async (id) => {
    const result = await pool.query(
        `
        DELETE FROM nilai
        WHERE id = $1
        RETURNING *
        `,
        [id]
    );

    if (result.rows.length === 0) {
        throw new Error("Data nilai tidak ditemukan");
    }

    return result.rows[0];
};


module.exports = {
    getAllNilai,
    getNilaiById,
    createNilai,
    updateNilai,
    deleteNilai
};