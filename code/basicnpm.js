const http=require('http')
const data = [
    {id:1, name:'nareshit'},
    {id:2, name:'bangalore'},
    {id:3, name:'hyd'}
   ]
const server=http.createServer((req,res)=>{
    res.writeHead(200,"it is the status code",{'content-type':'application/json'})
    res.write(JSON.stringify(data))
    res.end()
})
server.listen(5000, () =>
{
    console.log(`server is running at http://localhost:5000`)
})