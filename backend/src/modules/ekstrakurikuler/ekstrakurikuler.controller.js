const ekstrakurikulerService = require("./ekstrakurikuler.service");


// GET semua
const getAllEkstrakurikuler = async (req, res) => {
    try {

        const data = await ekstrakurikulerService.getAllEkstrakurikuler();

        res.json({
            success: true,
            data
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// GET by ID
const getEkstrakurikulerById = async (req, res) => {
    try {

        const data = await ekstrakurikulerService.getEkstrakurikulerById(
            req.params.id
        );

        res.json({
            success: true,
            data
        });

    } catch (error) {

        res.status(404).json({
            success: false,
            message: error.message
        });

    }
};


// POST
const createEkstrakurikuler = async (req, res) => {
    try {

        const data = await ekstrakurikulerService.createEkstrakurikuler(
            req.body
        );

        res.status(201).json({
            success: true,
            message: "Ekstrakurikuler berhasil ditambahkan",
            data
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// PUT
const updateEkstrakurikuler = async (req, res) => {
    try {

        const data = await ekstrakurikulerService.updateEkstrakurikuler(
            req.params.id,
            req.body
        );

        res.json({
            success: true,
            message: "Data ekstrakurikuler berhasil diperbarui",
            data
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// DELETE
const deleteEkstrakurikuler = async (req, res) => {
    try {

        await ekstrakurikulerService.deleteEkstrakurikuler(
            req.params.id
        );

        res.json({
            success: true,
            message: "Data ekstrakurikuler berhasil dihapus"
        });

    } catch (error) {

        res.status(404).json({
            success: false,
            message: error.message
        });

    }
};


module.exports = {
    getAllEkstrakurikuler,
    getEkstrakurikulerById,
    createEkstrakurikuler,
    updateEkstrakurikuler,
    deleteEkstrakurikuler
};