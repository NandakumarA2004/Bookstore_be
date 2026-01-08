const mongoose = require('mongoose')

const jobschema = new mongoose.Schema({

    jobTitle: {
        required: true,
        type: String

    },
    jobLocation: {
        required: true,
        type: String
    },
    jD: {
        required: true,
        type: String
    },
    Salary: {
        required: true,
        type: String
    },
    expreience: {
        required: true,
        type: String
    },
    publishedDate: {
        required: true,
        type: String
    },
    requiredQualification: {
        required: true,
        type: String

    },
    skills: {
        reuired: true,
        type: String
    },
    contactMail: {
        default: 'Admin@gmail.com',
        type: String
    },
    lastDate: {
        reuired: true,
        type: String
    }



})

const jobModel =mongoose.model('jobroles',jobschema)

module.exports = jobModel