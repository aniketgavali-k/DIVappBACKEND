const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createIdentity,
  getIdentity,
  updateIdentity,
  deleteIdentity
} = require("../controllers/identityController");


router.post("/create", authMiddleware, createIdentity);

router.get("/me", authMiddleware, getIdentity);

router.put("/update", authMiddleware, updateIdentity);

router.delete("/delete", authMiddleware, deleteIdentity);

module.exports = router;