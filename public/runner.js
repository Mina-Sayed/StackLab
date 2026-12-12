// Only a temporary, opaque-origin frame hosts the disposable worker.
function isolate(src,inputs){
return new Promise(resolve=>{
 const frame=document.createElement('iframe'),tag=crypto.randomUUID()
 frame.hidden=true
 frame.sandbox='allow-scripts'
 const workerBody=`onmessage=async e=>{
   const send=self.postMessage.bind(self)
   try{
     const fn=new Function("input","console",'"use strict";\\n'+e.data.src)
     let out=[]
     for(let value of e.data.inputs){
       let logs=[]
       const log=(...a)=>{if(logs.length<8)logs.push(a.map(v=>typeof v==="string"?v:JSON.stringify(v)).join(" ").slice(0,400))}
       try{let x=await fn(value,{log,info:log,warn:log,error:log})
        let str=JSON.stringify(x)
        out.push({value:str===undefined?"undefined":str.slice(0,1600),logs})
       }catch(err){out.push({err:String(err).slice(0,400),logs})}
     }
     send({out})
   }catch(err){send({err:String(err).slice(0,400)})}
 }`
 let finished=false
 function stop(data){if(finished)return;finished=true;clearTimeout(limit);window.removeEventListener('message',receive);frame.remove();resolve(data)}
 const limit=setTimeout(()=>stop({err:'Time limit exceeded (3s)'}),3000)
 function receive(e){
   if(e.source!==frame.contentWindow||e.data?.tag!==tag)return
   if(e.data.ready){frame.contentWindow.postMessage({src,inputs},'*');return}
   let data=e.data.data
   if(data?.err)return stop({err:String(data.err).slice(0,400)})
   if(!Array.isArray(data?.out)||data.out.length!==inputs.length||data.out.some(r=>!Array.isArray(r?.logs)||typeof(r.value??r.err)!=='string'))return stop({err:'Invalid output'})
   stop(data)
 }
 window.addEventListener('message',receive)
 frame.srcdoc=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; connect-src 'none'"><script>
 const tag="${tag}", worker=new Worker(URL.createObjectURL(new Blob([${JSON.stringify(workerBody)}],{type:"text/javascript"})));
 worker.onmessage=e=>{worker.terminate();parent.postMessage({tag,data:e.data},"*")}
 worker.onerror=e=>parent.postMessage({tag,data:{err:e.message||"Worker unavailable"}},"*")
 onmessage=e=>{if(e.source===parent) worker.postMessage(e.data)}
 parent.postMessage({tag,ready:true},"*")
 <\/script>`
 document.body.append(frame)
})
}
