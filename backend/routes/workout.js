const express = require("express");
const workOutModel = require("./../models/WorkOut.js");
const {createWorkOut,getAllWorkOut,getTheWorkOut,updateWorkOut,deleteTheWorkOut} = require("./../controller/workOuts.js");
const router = express.Router();

router.get('/',getAllWorkOut);

router.get("/:id",getTheWorkOut);

router.post("/",createWorkOut);

router.delete("/:id",deleteTheWorkOut);

router.put("/:id",updateWorkOut);

router.patch("/:id",updateWorkOut);

module.exports = router;