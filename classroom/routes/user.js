const express = require("express");
const router = express.Router();

// Index route
router.get("/",(req,res)=>{
    res.send("GET for users ");
})

//Show route
router.get("/:id",(req,res)=>{
    res.send("GET for user id");
});

//post route
router.post("/",(req,res)=>{
    res.send("POST for users");
});

//delete route
router.delete("/:id",(req,res)=>{
    res.send("DELETE for  user id");
});

module.exports = router;