const express = require('express');
const multer = require('multer');
const { csvToJson } = require('../services/fileService');
const { insertUsers, printAgeDistribution } = require('../services/userService');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/', upload.single('file'), async (req, res) => {
  try {
    const filePath = req.file.path;
    const jsonData = await csvToJson(filePath);

    await insertUsers(jsonData);
    await printAgeDistribution();

    res.json({ message: 'CSV processed successfully', data: jsonData });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
