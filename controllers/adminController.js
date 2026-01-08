const userModel = require('../models/userModels')

exports.getallUsers = async (req, res) => {
    try {

        let allUsers = await userModel.find({ userType: { $nin: ['Admin', 'admin'] } }).select('-password')
        res.status(200).json(allUsers)

    } catch (error) {

        console.log(error)
        res.status(500).json({ message: "something went wrong in the server" })

    }



}