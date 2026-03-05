const Document = require("../models/Document");
const crypto = require("crypto");
const path = require("path");
const fs = require("fs");
const { encrypt } = require("../utils/encryption");
const DocumentShare = require("../models/DocumentShare");
exports.uploadDocument = async (req, res) => {
  try {

    const filePath = req.file.path;

    // read uploaded file
    const fileBuffer = fs.readFileSync(filePath);
     const fileHash = crypto
      .createHash("sha256")
      .update(fileBuffer)
      .digest("hex");

    const document = new Document({
      userId: req.user.id,
      documentType: req.body.documentType,
      filePath: filePath,
      fileHash: fileHash
    });

    // encrypt file
    const encryptedFile = encrypt(fileBuffer);

    // overwrite original file with encrypted version
    fs.writeFileSync(filePath, encryptedFile);

    const newdocument = new Document({
      userId: req.user.id,
      documentType: req.body.documentType,
      filePath: filePath
    });

    await document.save();

    res.json({
      message: "Document uploaded and encrypted 🔐",
      document
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.getUserDocuments = async (req, res) => {

  try {

    const documents = await Document.find({
      userId: req.user.id
    });

    res.json(documents);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

exports.updateDocument = async (req, res) => {
  try {

    const documentId = req.params.id;

    const { documentType } = req.body;

    const document = await Document.findOne({
      _id: documentId,
      userId: req.user.id
    });

    if (!document) {
      return res.status(404).json({
        message: "Document not found"
      });
    }

    if (documentType) {
      document.documentType = documentType;
    }

    await document.save();

    res.json({
      message: "Document updated successfully",
      document
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
exports.deleteDocument = async (req, res) => {
  try {

    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({ message: "Document not found" });
    }

    // delete file from uploads folder
    if (fs.existsSync(document.filePath)) {
      fs.unlinkSync(document.filePath);
    }

    // delete document from database
    await Document.findByIdAndDelete(req.params.id);

    res.json({ message: "Document deleted successfully 🗑️" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.updateDocument = async (req, res) => {
  try {

    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({ message: "Document not found" });
    }

    if (document.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    document.documentType = req.body.documentType;

    await document.save();

    res.json({ message: "Document updated successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.downloadDocument = async (req, res) => {
  try {

    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({ message: "Document not found" });
    }

    res.download(document.filePath);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.verifyDocument = async (req, res) => {
  try {

    const { hash } = req.body;

    const document = await Document.findOne({ fileHash: hash });

    if (!document) {
      return res.status(404).json({
        message: "Document not found or invalid ❌"
      });
    }

    res.json({
      message: "Document verified successfully ✅",
      documentType: document.documentType,
      uploadedBy: document.userId,
      uploadedAt: document.createdAt
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.shareDocument = async (req, res) => {

  try {

    const { documentId, sharedWith } = req.body;

    const token = crypto.randomBytes(20).toString("hex");

    const share = new DocumentShare({
      documentId,
      sharedWith,
      accessToken: token,
      expiresAt: Date.now() + 10 * 60 * 1000
    });

    await share.save();

    const shareLink = `http://localhost:5000/api/documents/access/${token}`;

    res.json({
      message: "Secure share link generated",
      shareLink
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

};


exports.accessSharedDocument = async (req, res) => {
 try {

  const { token } = req.params;

  const share = await DocumentShare.findOne({ accessToken: token })
   .populate("documentId");

  if (!share) {
   return res.status(404).json({ message: "Invalid link" });
  }

  if (!share.documentId) {
   return res.status(404).json({ message: "Document not found" });
  }

  const filePath = path.join(__dirname, "..", share.documentId.filePath);

  res.sendFile(filePath);

  console.log("Share record:", share);
console.log("Document:", share.documentId);
 } catch (error) {
  res.status(500).json({ error: error.message });
 }
};