const validateUser = (req, res, next) => {

    const {
        username,
        password,
        role_id
    } = req.body;


    if (
        !username ||
        !password ||
        !role_id
    ) {
        return res.status(400).json({
            success: false,
            message: "Data user harus lengkap"
        });
    }


    next();
};


module.exports = {
    validateUser
};