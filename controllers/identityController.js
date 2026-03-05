const Identity = require("../models/Identity");

// CREATE IDENTITY
exports.createIdentity = async (req, res) => {
  try {

    const identity = await Identity.create({
      user: req.user.id,
      fullName: req.body.fullName,
      dob: req.body.dob,
      address: req.body.address,
      phone: req.body.phone,
      aadhaarNumber: req.body.aadhaarNumber,
      panNumber: req.body.panNumber
    });

    res.json({
      message: "Identity created successfully",
      identity
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// GET IDENTITY
exports.getIdentity = async (req, res) => {
  try {

    const identity = await Identity.findOne({ user: req.user.id });

    res.json(identity);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// UPDATE IDENTITY
exports.updateIdentity = async (req, res) => {
  try {

    const identity = await Identity.findOneAndUpdate(
      { user: req.user.id },
      req.body,
      { new: true }
    );

    res.json({
      message: "Identity updated",
      identity
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// DELETE IDENTITY
exports.deleteIdentity = async (req, res) => {
  try {

    await Identity.findOneAndDelete({ user: req.user.id });

    res.json({
      message: "Identity deleted"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};