const validateRegister = (req, res, next) => {

    const {
        username,
        password,
        role_id
    } = req.body;

    if (!username || !password || !role_id) {
        return res.status(400).json({
            success: false,
            message: "Data register harus lengkap"
        });
    }

    next();
};


const validateLogin = (req, res, next) => {

    const {
        username,
        password
    } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            success: false,
            message: "Username dan password wajib diisi"
        });
    }

    next();
};


module.exports = {
    validateRegister,
    validateLogin
};