const express = require('express');
const router = express.Router();
const MenuItem = require('../models/MenuItem');

router.post('/',async (req, res) => { 
  try {
    const data = req.body
    const newMenuItem = new MenuItem(data);

    const response = await newMenuItem.save();
    console.log('data saved');
    res.status(200).json(response);
  }
  catch (err) {
    console.log("error while saving", err.message);
    res.status(500).json({ error: err.message})
  
 }
})

module.exports = router;