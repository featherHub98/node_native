const http = require("http");
const url = require('url');
const cors = require('cors')
const port = 3000;

const server = http.createServer(async(req,res)=>{
    const parsedUrl = url.parse(req.url, true);
    const {pathname,query}=parsedUrl;
    if (pathname === '/users' && req.method=== 'GET'){
        res.writeHead(200,{'Content-Type' : 'application/json'});
        res.end(JSON.stringify({message : 'Users endpoint'}))
    }
    else if (pathname === '/users' && req.method=== 'POST'){
         res.writeHead(200,{'Content-Type' : 'application/json'});
        res.end(JSON.stringify({message : 'Users endpoint'}))   
    }   
    else if (pathname === '/users' && req.method=== 'PUT'){
        res.writeHead(200,{'Content-Type' : 'application/json'});
        res.end(JSON.stringify({message : 'Users endpoint'}))
    }
    else if (pathname === '/users' && req.method=== 'DELETE'){
        res.writeHead(200,{'Content-Type' : 'application/json'});
        res.end(JSON.stringify({message : 'Users endpoint'}))
    }
     else {
    res.writeHead(404);
    res.end('Not Found');
  }
})
server.listen(port,()=>{
    console.log("server online");
    
})