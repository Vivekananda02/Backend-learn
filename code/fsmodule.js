const fs=require('fs');
fs.writeFileSync('vivek.txt',"hello to vivekananda patri");
const data=fs.readFileSync('vivek.txt','utf-8')
console.log(data);
fs.appendFileSync('vivek.txt',"this is extra data");
// fs.unlikSync('vivek.txt')