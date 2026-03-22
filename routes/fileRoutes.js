const express = require("express");
const multer = require("multer");
const { v4: uuidv4 } = require("uuid");

const File = require("../models/File");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, uuidv4() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

router.post("/", auth, upload.single("file"), async (req, res) => {

  try {

    const file = new File({
      name: req.file.originalname,
      size: req.file.size,
      type: req.file.mimetype,
      path: req.file.path
    });

    await file.save();

    res.json(file);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

});

router.get("/", auth, async (req, res) => {

  const files = await File.find();
  res.json(files);

});

router.delete("/:id", auth, async (req, res) => {

  await File.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });

});

module.exports = router;