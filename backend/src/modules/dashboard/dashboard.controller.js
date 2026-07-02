const dashboardService = require("./dashboard.service");


const getStatistics = async (req, res) => {

    try {

        const data =
            await dashboardService.getStatistics();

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
const getKeuanganStatistics =
async (req,res)=>{

    try{

        const data =
        await dashboardService
        .getKeuanganStatistics();

        res.json({
            success:true,
            data
        });

    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

};
const getAkademikStatistics =
async (req,res)=>{

    try{

        const data =
        await dashboardService
        .getAkademikStatistics();

        res.json({
            success:true,
            data
        });

    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

};
module.exports = {
    getStatistics,
    getKeuanganStatistics,
    getAkademikStatistics
};