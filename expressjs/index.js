import express from 'express'
const app=express()
const port=5000
let data=[
    {id:1,name:"vivek"},
     {id:2,name:"raj"},
      {id:3,name:"hari"},
]
// app.method(path,callbackfunction)
app.get('/',(req,res)=>{
    res.json({"name":"vivek","age":"23"})
    

})
app.get('/data',(req,res)=>{
    res.status(200).send(data);

})
app.listen(port,()=>{
   console.log("sever is running at http://localhost:5000") 
})