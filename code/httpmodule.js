const http=require('http');
const data=[
    {
        "Title":"wings pf fire",
        "author":"abdulkalam"
    },
    {
        "Title":"vivekanada patri",
        "author":"abdulkalam"  
    }
]
const server=http.createServer((req,res)=>
{

    res.writeHead(200,"this is status code",{'content-type':'application/json'})
    res.write(JSON.stringify(data))
    res.end()
})
 server.listen(5000,()=>{
    console.log("server is running at http://localhost:5000")
 })