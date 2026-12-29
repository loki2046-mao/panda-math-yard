const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const raw=fs.readFileSync(path.resolve(__dirname,process.env.PREVIEW?'../.local/preview.html':'../release/会动的算式·小学数学.html'),'utf8')
const script=raw.split('<script>')[1].split('</script>')[0],stub={addEventListener(){}}
const scope={document:{...stub,getElementById(){return stub}},window:stub,history:{},matchMedia:()=>({matches:true})}
vm.runInNewContext(script.slice(0,script.lastIndexOf('route()'))+'globalThis.api={all,byId,exercise,blanks,tabs,same,pageExperiments:typeof pageExperiments==="undefined"?new Map():pageExperiments,bookRows};})();',scope)
module.exports=scope.api
