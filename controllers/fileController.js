const File = require("../models/File");

exports.getFiles = async (req, res) => {

  try {

    const files = await File.find();
    res.json(files);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};

exports.deleteFile = async (req, res) => {

  try {

    await File.findByIdAndDelete(req.params.id);
    res.json({ message: "File deleted" });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};