const validateNilai = (req, res, next) => {

    const {
        siswa_id,
        mapel_id,
        guru_id,
        nilai_tugas,
        nilai_uts,
        nilai_uas,
        semester,
        tahun_ajaran
    } = req.body;


    if (
        !siswa_id ||
        !mapel_id ||
        !guru_id ||
        nilai_tugas == null ||
        nilai_uts == null ||
        nilai_uas == null ||
        !semester ||
        !tahun_ajaran
    ) {
        return res.status(400).json({
            success: false,
            message: "Data nilai harus lengkap"
        });
    }

    next();
};


module.exports = {
    validateNilai
};