const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads"); // make sure 'uploads' folder exists
  },
  filename: (req, file, cb) => {
    const date = Date.now();
    cb(null, `bookstore-${date}-${file.originalname}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (
    file.mimetype === "application/pdf" 

  ) {
    cb(null, true); // accept file
  } else {
    cb(null, false); // reject non-image files
  }
};




const resumeMulterMiddleware = multer({ storage, fileFilter });

module.exports = resumeMulterMiddleware;