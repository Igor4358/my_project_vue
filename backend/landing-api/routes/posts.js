var express = require('express');
var router = express.Router();

router.post('/:post',(req,res) =>{
const post = req.params.post;
    const bodyData = req.body;
    res.json({
        success: true,
        message:'POST-запрос получен',
        postParam:post,
        receivedData: bodyData
    });
});

module.exports = router;