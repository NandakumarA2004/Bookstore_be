const jwt = require("jsonwebtoken");

const jwtAdminMiddleware = async (req, res, next) => {
  try {

    let token = req.headers.authorization?.split(" ")[1];

    if (token) {
      let jwtData = jwt.verify(token, process.env.jwtSecret);

      if (jwtData.userType === 'Admin' || jwtData.userType === 'admin') {
        req.userMail = jwtData.email;
        next();
      } else {
        res.status(401).json({ message: "This operatio can only be done by admin" });
      }
    } else {
      res.status(400).json({ message: "invalid token , please login" });
    }
  } catch (error) {
    res
      .status(400)
      .json({ message: "Error occurred in server while validating token" });
  }
};

module.exports = jwtAdminMiddleware;