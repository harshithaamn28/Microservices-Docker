const express=require('express');
const app=express();
const PORT=4001;
const users=[
    {id:1,name:"Jack"},
    {id:2,name:"John"}
];
app.get('/',(req,res)=>{
    res.send("users server is running");

});
app.get('/users',(req,res)=>{
    res.json(users);
});
app.listen(PORT,()=>{
    console.log(`users services is running on port {$PORT}`);
});