const usersService = require("./users.service");


const getAllUsers = async (req, res) => {

    try {

        const data =
            await usersService.getAllUsers();


        res.json({
            success: true,
            data
        });

    } catch(error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const getUserById = async (req, res) => {

    try {

        const data =
            await usersService.getUserById(req.params.id);


        res.json({
            success: true,
            data
        });

    } catch(error) {

        res.status(404).json({
            success:false,
            message:error.message
        });
    }
};


const createUser = async (req, res) => {

    try {

        const data =
            await usersService.createUser(req.body);


        res.status(201).json({
            success:true,
            message:"User berhasil ditambahkan",
            data
        });


    } catch(error) {

        res.status(400).json({
            success:false,
            message:error.message
        });
    }
};


const updateUser = async(req,res)=>{

    try {

        const data =
        await usersService.updateUser(
            req.params.id,
            req.body
        );


        res.json({
            success:true,
            message:"User berhasil diupdate",
            data
        });


    } catch(error) {

        res.status(400).json({
            success:false,
            message:error.message
        });
    }
};


const deleteUser = async(req,res)=>{

    try {

        const data =
        await usersService.deleteUser(req.params.id);


        res.json({
            success:true,
            message:"User berhasil dihapus",
            data
        });


    } catch(error){

        res.status(404).json({
            success:false,
            message:error.message
        });
    }
};


module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};