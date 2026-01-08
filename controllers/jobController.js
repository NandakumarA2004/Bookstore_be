const jobModel = require("../models/jobmodel")

exports.jobControllers = async (req, res) => {

    try {

        let {
            jobLocation, jobTitle, jD, Salary, expreience, publishedDate, requiredQualification, skills, lastDate


        } = req.body


        if (jobLocation && jobTitle && jD && Salary && expreience && publishedDate && requiredQualification && skills && lastDate) {
            //proceed to api call

            let newJob = new jobModel({
                jobLocation, jobTitle, jD, Salary, expreience, publishedDate, requiredQualification, skills, lastDate

            })

            await newJob.save()

            res.status(201).json({ message: 'succesfully added' })
        } else {
            res.status(400).json({ message: "please fill the form" })
        }


    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "something went wrong in the server" })

    }

}

exports.getAlljobs = async (req, res) => {

    try {

        let allJobs = await jobModel.find()
        res.status(200).json(allJobs)

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Something went wrong in the server" })

    }

}

exports.deleteJob = async (req, res) => {

    try {
        let { id } = req.params
        await jobModel.findOneAndDelete({ _id: id });
        res.status(200).json({ message: 'deleted sucessfully' })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Something went wrong in the server" })
    }
}