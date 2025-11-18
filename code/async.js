import { rejects } from "assert"
import { error } from "console"
import fs from "fs"
import { resolve } from "path"
// const x=fs.readFile('vivek.txt','utf-8',(error,data)=>{
  
//  try
//     {
//         if (data) {
// 					console.log(data)
// 				}
//     }
//     catch (err)
//     {
//         console.log(err)
//     }
// })

// setTimeout(() =>
// {
//     console.log("start")
//     setTimeout(() =>
//     {
//         console.log("start2")
//         setTimeout(() =>
//         {
//             console.log("Task 1 completed")
//         },2000)
//     },2000)
// }, 2000);


// PROMISES

let p=new Promise((resolve,rejects)=>{
    setTimeout(()=>{
        resolve("start")
    },2000)
})
let p1=new Promise((resolve,rejects)=>{
    setTimeout(()=>{
        resolve("start2")
    },2000)
})
let p2=new Promise((resolve,rejects)=>{
    setTimeout(()=>{
        resolve("start3")
    },2000)
})

.then((response)=>{
   console.log(response)
   return p
})
.then((response)=>{
   console.log(response)
   return p1
})
.then((response)=>{
   console.log(response)
   return p2
})
.catch((error)=>{
    console.log(error)
})


 async function demo(){
   const res1 = await p;  
    console.log(res1);
    const res2 = await p1;
    console.log(res2);
    const res3 = await p2;
    console.log(res3);

}
demo()
// console.log(p)
// console.log("Task 2 completed")