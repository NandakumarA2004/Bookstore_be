const bookModel = require('../models/bookModel');
const userModel = require('../models/userModels')
const jwt = require('jsonwebtoken')

exports.registerUser = async (req, res) => {


  let userName = req.body.userName;
  let password = req.body.password;
  let email = req.body.email;



  try {

    if (userName && password && email) {


      let existingUser = await userModel.findOne({ email: email })
      if (existingUser) {
        res.status(409).json({ message: "useer with same mail id already exists" })
      } else {
        let newUser = new userModel({ userName, password, email })
        await newUser.save()
        res.status(201).json(newUser)
      }

    } else {
      res.status(400).json({ message: "please fil the fields" })
    }

  } catch (error) {
    res.status(500).json({ message: "error occured in the server" })

  }


}


exports.loginUser = async (req, res) => {
  try {
    let email = req.body.email;
    let password = req.body.password;

    let existingUser = await userModel.findOne({ email: email });

    if (existingUser) {
      if (existingUser.password == password) {

        let payLoad = {
          email: existingUser.email,
          userName: existingUser.userName,
          userType: existingUser.userType
        };

        let token = await jwt.sign(payLoad, process.env.jwtSecret);

        return res.status(200).json({
          message: "login successful",
          token: token,
          user: existingUser
        });
      } else {
        return res.status(400).json({ message: "password is incorrect" });
      }
    } else {
      return res.status(404).json({
        message: "There is no user registered with this email id"
      });
    }

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Error occurred in server"
    });
  }
};


exports.googleLogin = async (req, res) => {
  try {
    let { userName, email, profilePic } = req.body
    let existingUser = await userModel.findOne({ email: email })
    if (existingUser) {

      // login logic
      let payLoad = {
        email: existingUser.email,
        userName: existingUser.userName,
        userType: existingUser.userType
      };
      let token = await jwt.sign(payLoad, process.env.jwtSecret)
      res.status(200).json({
        message: "Login sucess",
        token: token,
        user: existingUser
      })


    } else {
      ``
      // register
      let newUser = new userModel({ userName, email, profilePic, password: 'google password' })
      newUser.save()


      let payLoad = {
        email: newUser.email,
        userName: newUser.userName,
        userType: newUser.userType
      };
      let token = await jwt.sign(payLoad, process.env.jwtSecret)

      res.status(200).json({ message: "sucessfull", token: token, user: newUser })


    }

  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "error occured in server" })


  }
}

exports.updateProfile = async (req, res) => {

  try {

    let { userName, password, bio } = req.body
    let image = req.file ? req.file.filename : null
    console.log("Update request received:", { userName, password, bio, image })
    let { id } = req.params

    // Build update object - only include fields that are provided
    let updateData = {}
    if (userName) updateData.userName = userName
    if (password) updateData.password = password
    if (bio) updateData.bio = bio
    if (image) updateData.profilePic = image

    console.log("Updating user with data:", updateData)
    let updatedUser = await userModel.findByIdAndUpdate({ _id: id }, updateData, { new: true });
    //used to update the latest data to be display to the fornt end
    res.status(200).json({ message: "sucessfully updated", updatedUser })
  } catch (error) {

    console.log(error)
    res.status(500).json({ message: "error occured in server" })

  }
}