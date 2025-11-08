const express=require("express");
const app=express();
const db = require("./db");
app.use(express.json());
const student=[{"name":"pankaj","email":"kpankaj@gmail.com"}];
 
app.get("/user",(req,res)=>{
    res.status(200).json({
        "message":"user get data"+ student.length,
        "user":student
    })
})

app.post("/post_data",(req,res)=>{
    const {name,email,address}=req.body;
    const stu=[{"name":name,"email":email}];
    student.push(stu);
    res.status(201).json({
        "meaage":"create data",
        "id":101,
        "name":name,
        "email":email,
        "address":address,
    })
});
app.patch("/patch_data/:id",(req,res)=>{
    const id=req.params.id;
    const{name}=req.body;
    res.status(200).json({
        "message":"create Data",
        "id":id,
        "name":name
        
    })
})

app.listen(2000,()=>{
    console.log('Pankaj Kumar');
})