const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
    if(req.query.limit){
        console.log("confirmado 200");
        return res.status(200).json({ mensaje : "limite recibido" });
    }else{
        res.status(400).json({ mensaje : "limite no recibido" });
    }
});
router.post("/", (req, res) => {
    return res.status(201).json({ mensaje : "ok 200" });
});
router.put("/", (req, res) => {
    return res.status(501).json({ mensaje : "ok 200" });
});
router.delete("/", (req, res) => {
    return res.status(501).json({ mensaje : "ok 200" });
});
router.patch("/", (req, res) => {
    return res.status(405).json({ mensaje : "ok 200" });
});

//5
router.get("/:id", (req, res) =>{
    const {id} = req.params;
    if(Number(id) && id > 0){
        return res.status(200).json({ mensaje : "ok 200" });
    }
    else{
        res.status(400).json({ mensaje : "Error 400" });
    }
});
//----------------------------------------------------------------------
module.exports = router;



