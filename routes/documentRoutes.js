const express = require("express");
const router = express.Router();

const upload = require("../config/multer");
const authMiddleware = require("../middleware/authMiddleware");

const {
  uploadDocument,
  getUserDocuments,
  deleteDocument,
  updateDocument,
  downloadDocument
} = require("../controllers/documentController");


// Upload document
router.post(
  "/upload",
  authMiddleware,
  upload.single("document"),
  uploadDocument
);

//verify document 
const { verifyDocument } = require("../controllers/documentController");

router.post("/verify-document", verifyDocument);

// Get all documents of logged-in user
router.get(
  "/my-documents",
  authMiddleware,
  getUserDocuments
);


// Update document
router.put(
  "/update/:id",
  authMiddleware,
  updateDocument
);


// Delete document
router.delete(
  "/delete/:id",
  authMiddleware,
  deleteDocument
);


// Download document
router.get(
  "/download/:id",
  authMiddleware,
  downloadDocument
);

//share document
const {
  shareDocument,
  accessSharedDocument
} = require("../controllers/documentController");

router.post("/share", authMiddleware, shareDocument);

router.get("/access/:token", accessSharedDocument);

module.exports = router;