const pool = require("../../config/db");


const getStatistics = async () => {

    const siswa = await pool.query(
        "SELECT COUNT(*) FROM siswa"
    );

    const guru = await pool.query(
        "SELECT COUNT(*) FROM guru"
    );

    const kelas = await pool.query(
        "SELECT COUNT(*) FROM kelas"
    );

    const mapel = await pool.query(
        "SELECT COUNT(*) FROM mapel"
    );

    const pembayaran = await pool.query(`
        SELECT 
            COALESCE(SUM(jumlah_bayar),0) AS total
        FROM pembayaran
        WHERE status = 'Lunas'
    `);


    return {
        jumlah_siswa: siswa.rows[0].count,
        jumlah_guru: guru.rows[0].count,
        jumlah_kelas: kelas.rows[0].count,
        jumlah_mapel: mapel.rows[0].count,
        total_pembayaran: pembayaran.rows[0].total
    };
};

const getKeuanganStatistics = async () => {

    const totalPembayaran = await pool.query(`
        SELECT
        COALESCE(SUM(jumlah_bayar),0) AS total
        FROM pembayaran
        WHERE status='Lunas'
    `);

    const transaksi = await pool.query(`
        SELECT COUNT(*)
        FROM pembayaran
    `);

    const lunas = await pool.query(`
        SELECT COUNT(*)
        FROM pembayaran
        WHERE status='Lunas'
    `);

    const belumLunas = await pool.query(`
        SELECT COUNT(*)
        FROM pembayaran
        WHERE status!='Lunas'
    `);

    return {
        total_pembayaran:
            totalPembayaran.rows[0].total,

        jumlah_transaksi:
            transaksi.rows[0].count,

        lunas:
            lunas.rows[0].count,

        belum_lunas:
            belumLunas.rows[0].count
    };
};
const getAkademikStatistics = async () => {

    const siswa = await pool.query(`
        SELECT COUNT(*) FROM siswa
    `);

    const guru = await pool.query(`
        SELECT COUNT(*) FROM guru
    `);

    const kelas = await pool.query(`
        SELECT COUNT(*) FROM kelas
    `);

    const jadwal = await pool.query(`
        SELECT COUNT(*) FROM jadwal
    `);

    return {
        jumlah_siswa:
            siswa.rows[0].count,

        jumlah_guru:
            guru.rows[0].count,

        jumlah_kelas:
            kelas.rows[0].count,

        jumlah_jadwal:
            jadwal.rows[0].count
    };
};
module.exports = {
    getStatistics,
    getKeuanganStatistics,
    getAkademikStatistics
};