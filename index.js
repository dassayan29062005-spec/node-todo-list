// import http protocal
const { log, error } = require('console');
const http=require('http');
const list=["sayan das","oracle","software dev"]

function asimpleserver(req,res){
    const {method,url}=req;
    console.log(method,url);
    if(url.toLowerCase()==='/todos'){
        if(method=== 'GET'){
            res.writeHead(200,{"Content-Type":"text/html"});
            res.write(list.toString());
            res.end()
            
        }else if(method==="POST"){
            let body='';
            req.on('error',(err)=>{
                console.error(err);
            }).on('data',(chunk)=>{
                body+=chunk
                console.log(chunk);
            }).on('end',()=>{
                body=JSON.parse(body)
                // console.log(body);
                let newtodo= list;
                newtodo.push(body.item)
                
           res.writeHead(201, { "Content-Type": "text/html" });
                res.write("Added successfully");
                res.end();
                
            })
            // data lose is prevented
            return;
        }
        else if(method==="DELETE"){
            let body='';
            req.on('error',(e)=>{
                res.writeHead('401',"error")
                res.end();
            
            }).on('data',(c)=>{
                body+=c;

            }).on('end',()=>{
                body= JSON.parse(body);
                const index= list.indexOf(body.item);
                if(index>-1){
                    list.splice(index,1);
                }
            })

        }
        
        else {
            res.writeHead(501);
            

        }
    }else {
        res.writeHead(404)
        
    }
    
res.end();
}

const a=http.createServer(asimpleserver)
// port number
const PORT=4000;
// application listening on port 4000
a.listen(PORT,()=>{
    console.log(`server is running on port http://localhost:${PORT}`);
    
});