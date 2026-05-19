const express=require('express');
const app=express();
const PORT=4002;
const products=[
    {id:1,name:"Laptop"},
    {id:2,name:"Keyboard"}
];
app.get('/',(req,res)=>{
    res.send("products server is running");

});
app.get('/products',(req,res)=>{
    res.json(products);
});
app.listen(PORT,()=>{
    console.log(`product services is running on port {$PORT}`);
});