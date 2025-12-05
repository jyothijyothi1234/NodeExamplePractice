

//http module:

// const http=require('http');

// const server = http.createServer((req,res)=>{


//         res.writeHead(200,{"Content-type":"text/plain"});
//     res.end("hello jyothi where are you")

// })

// const port=5001;
// server.listen(port,()=>{
//     console.log(`server is running in http://localhost:${port}`)
// })


// const http=require('http');

// const server=http.createServer((req,res)=>{

//     res.writeHead(200,{"Content-type":"text/html"});
//     res.end(`
    
//     <!DOCtype html>

//     <html>
// <head>
// <title> it is html </title>
// </head>
// <body>
// <h1> here the data where are you jyothi </h1>
// <p> useless hey senseless </p>
// </body>

//     </html>

//     `)
// })


// const port=4001;
// server.listen(port, ()=>{

//     console.log(`server is running in port http://localhost:${port}`)
// })




// file module:
// const fs=require("fs")

// fs.readFile("note.txt","utf-8",(err,data)=>{

//     if(err){
//         console.log("failed to read file")
//         return;
//     }

//     console.log(data)
// })



// const fs=require("fs")

// const content="\n hello jyothi where are you"
// fs.writeFile("note.txt",content,"utf-8",(err)=>{

//     if(err){
//         console.log("file is failed to read")
//         return;
//     }
//     console.log("fil is successfully")
// })



// const fs=require("fs");
// const content="Hey useless"

// fs.appendFile("note.txt",content,"utf-8",(err)=>{

//     if(err){
//         console.log("failed the file load")
//         return;
//     }
//     console.log("successfully sended")
// })



//url module:
// const url=require("url")

// const pasing=url.parse("https://www.google.com/search?q=images&rlz=1C1CHZN_enIN993IN993&oq=images&gs_lcrp=EgZjaHJvbWUyDggAEEUYJxg5GIAEGIoFMg4IARBFGCcYOxiABBiKBTIKCAIQABixAxiABDIHCAMQABiABDIKCAQQABixAxiABDIKCAUQABixAxiABDIKCAYQABixAxiABDIHCAcQABiABDIHCAgQABiABDIKCAkQABixAxiABNIBCDI5MThqMGo3qAIAsAIA&sourceid=chrome&ie=UTF-8")

// console.log(pasing)

// const Url ={
//     protocol: 'https:',
//     slashes: true,
//     host: 'www.jyothi.com',
//     hostname: 'www.google.com',
//     query:{name:"jyothi",city:"nellore"},
//     pathname: '/path',
//   }

//   const formated=url.format(Url)

//   console.log(formated)


//os module:
// const os=require("os")
// console.log(os.arch())
// console.log(os.cpus())
// console.log(os.freemem())
// console.log(os.hostname())
// console.log(os.platform())
// console.log(os.release())
// console.log(os.tmpdir())
// console.log(os.totalmem())
// console.log(os.uptime())
// console.log(os.type())