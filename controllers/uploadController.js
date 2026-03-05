const Document = require("../models/Document");

exports.uploadDocument = async (req, res) => {
  try {

    const document = new Document({
      userId: req.user.id,              // from JWT middleware
      documentType: req.body.documentType,
      filePath: req.file.path           // multer uploaded file path
    });

    await document.save();

    res.json({
      message: "Document uploaded successfully ✅",
      document
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};