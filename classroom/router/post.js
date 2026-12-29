const express = require("express");
const router = express.Router();

// Index- users
router.get("/",(req,res) =>{
    res.send("get for posts");
});

// show- users
router.get("/:id",(req,res) =>{
    res.send("get for post id");
});

// POST-users
router.post("/",(req,res) =>{
    res.send("post for posts");
});

// DELETE users
router.delete("/:id",(req,res) =>{
    res.send("Delete for posts id");
});

module.exports = router;