const applicationModel = require("../models/applicationModel")

exports.applyJobController = async (req, res) => {
    try {
        let { name, email, phoneNo, jobRole, jobId, qualification } = req.body
        if (!req.file) {
            return res.status(400).json({ message: "Resume file is required" })
        }
        let resume = req.file.filename
        let newApplication = new applicationModel({
            name,
            email,
            phoneNo,
            jobRole,
            jobId,
            qualification,
            resume
        })
        await newApplication.save()
        res.status(201).json({
            message: "Application submitted successfully"
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "Something went wrong in the server"
        })

    }
}
exports.getallApplicationsController = async (req, res) => {
    try {
        let allApplications = await applicationModel.find()
        res.status(200).json({
            message: "Applications fetched successfully",
            allApplications
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "Something went wrong in the server"
        })
    }
}
