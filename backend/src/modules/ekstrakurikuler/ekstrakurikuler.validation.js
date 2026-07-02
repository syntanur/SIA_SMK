const validateEkstrakurikuler = (req, res, next) => {

    const {
        nama_ekskul,
        guru_id,
        hari,
        jam_mulai,
        jam_selesai,
        tempat
    } = req.body;


    if (
        !nama_ekskul ||
        !guru_id ||
        !hari ||
        !jam_mulai ||
        !jam_selesai ||
        !tempat
    ) {
        return res.status(400).json({
            success: false,
            message: "Data ekstrakurikuler harus lengkap"
        });
    }

    next();
};


module.exports = {
    validateEkstrakurikuler
};