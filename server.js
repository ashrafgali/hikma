const http=require('http'),fs=require('fs'),path=require('path');
const root=__dirname,port=process.env.PORT||3000;
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon'};
http.createServer((req,res)=>{
  let p=decodeURIComponent(req.url.split('?')[0]);
  if(p==='/'||!path.extname(p))p='/index.html';
  const f=path.join(root,path.normalize(p));
  if(!f.startsWith(root)||['server.js','package.json'].includes(path.basename(f))){res.writeHead(404);return res.end('Not found');}
  fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);return res.end('Not found');}
    res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});res.end(d);});
}).listen(port,()=>console.log('Listening on '+port));
