// Each check starts with a fresh process. No browser, visit beacon or learner data.
const {execFileSync}=require('node:child_process')
const path=require('node:path')
const assert=require('node:assert/strict')
const dom=process.argv.includes('--dom')
const suite=dom ?
 ['ages/records','ages/contexts','ages/drag','books/yard-nav','replay/progress','replay/lessons','replay/parking','replay/stories','replay/train','school-flow','clock-turns','original-flow'] :
 ['books/catalog','number-reading','angle-turns','labs','school']
for(const test of suite) {
 console.log('— '+test)
 execFileSync(process.execPath,[path.join(__dirname,test+'.cjs')],{stdio:'inherit'})
}
if(!dom){
 const {all,bookRows,pageExperiments}=require('./scan.cjs')
 assert.equal(all.length,465)
 assert.equal(bookRows.length,1981)
 assert.equal(pageExperiments.size,501)
 execFileSync(process.execPath,['--no-warnings',path.resolve(__dirname,'../web/test.mjs')],{stdio:'inherit'})
}
