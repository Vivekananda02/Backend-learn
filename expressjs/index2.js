import express from 'express'
const app=express()
app.use(express.json())
let data=[
    {id:1,name:"vivek"},
     {id:2,name:"raj"},
      {id:3,name:"hari"},
]
app.get('/',(req,res)=>{
  res.json({"name":"vivek","age":"23"})
})
app.get('/data',(req,res)=>{
   res.status(200).send(data)
})
app.post('/data',(req,res)=>{
    const{id,name}=req.body;
    if(!id||!name){
        return res.status(401).json({message:"please enter id,name"})
    }
    const newData={
        id:id,
        name:name
    }
    data.push(newData)
    res.status(201).json({message:"sucessfully added",data})
})
app.listen(5000,()=>{
     console.log("sever is running at http://localhost:5000") 
})