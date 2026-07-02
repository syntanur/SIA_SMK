const nilaiService = require("./nilai.service");


// GET semua nilai
const getAllNilai = async (req, res) => {
    try {
        const data = await nilaiService.getAllNilai();

        res.status(200).json({
            success: true,
            message: "Data nilai berhasil diambil",
            data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET nilai berdasarkan ID
const getNilaiById = async (req, res) => {
    try {
        const data = await nilaiService.getNilaiById(req.params.id);

        res.status(200).json({
            success: true,
            message: "Data nilai ditemukan",
            data
        });

    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message
        });
    }
};


// POST tambah nilai
const createNilai = async (req, res) => {
    try {
        const data = await nilaiService.createNilai(req.body);

        res.status(201).json({
            success: true,
            message: "Data nilai berhasil ditambahkan",
            data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// PUT update nilai
const updateNilai = async (req, res) => {
    try {
        const data = await nilaiService.updateNilai(
            req.params.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: "Data nilai berhasil diperbarui",
            data
        });

    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message
        });
    }
};


// DELETE nilai
const deleteNilai = async (req, res) => {
    try {
        const data = await nilaiService.deleteNilai(req.params.id);

        res.status(200).json({
            success: true,
            message: "Data nilai berhasil dihapus",
            data
        });

    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    getAllNilai,
    getNilaiById,
    createNilai,
    updateNilai,
    deleteNilai
};