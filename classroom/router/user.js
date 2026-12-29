const express = require("express");
const router = express.Router();

// Index- users
router.get("/",(req,res) =>{
    res.send("get for users");
});

// show- users
router.get("/:id",(req,res) =>{
    res.send("get for users id");
});

// POST-users
router.post("/",(req,res) =>{
    res.send("post for users");
});

// DELETE users
router.delete("/:id",(req,res) =>{
    res.send("Delete for users id");
});

module.exports = router;