const multer = require("multer");
const fs = require("fs");

const storage = multer.diskStorage({

 destination: function (req, file, cb) {

 const username = req.user.name; // use name from user model
  const documentType = req.body.documentType || "other";

  const uploadPath = `uploads/${username}/${documentType}`;

  if (!fs.existsSync(uploadPath)) {
   fs.mkdirSync(uploadPath, { recursive: true });
  }

  cb(null, uploadPath);
 },

 filename: function (req, file, cb) {

  const uniqueName =
   Date.now() + "-" + file.originalname.replace(/\s/g, "_");

  cb(null, uniqueName);
 }

});

const upload = multer({ storage });

module.exports = upload;