// Exhaustively verify cross-edition references against the actual single-file build.
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm')
const html=fs.readFileSync(path.resolve(__dirname,'../../release/会动的算式·小学数学.html'),'utf8')
const main=html.split('<script>')[1].split('</script>')[0]
const stub={addEventListener(){}}
const scope={document:{...stub,getElementById(){return stub}},window:stub,history:{},matchMedia:()=>({matches:true})}
vm.runInNewContext(main.slice(0,main.lastIndexOf('route()'))+'globalThis.api={all,byId,bookRows,editions,byVolume,playIndex,labByKey,bookGames,indexedTopics,lessonSearch,matchWords,gradeOK,searchTerms,playMatches};})();',scope)
const {all,byId,editions,byVolume,playIndex,labByKey,bookGames,indexedTopics,lessonSearch,matchWords,gradeOK,searchTerms,playMatches}=scope.api
const result={lessons:all.length,activities:playIndex.length,games:bookGames.length,pep:byVolume.size}
assert.equal(all.length,465);assert.equal(playIndex.length,516);assert.equal(labByKey.size,playIndex.length)
const used=new Set()
for(const e of editions){
 const data=require('../../school/books/'+e.id+'.json')
 const ids=new Set()
 let units=0,links=0
 assert.equal(data.books.length,e.books.length)
 for(const b of data.books){
  const check=e.books.find(t=>t.key===b.key)
  assert(check);assert.equal(check.edition,b.edition);assert.equal(JSON.stringify(b.units),JSON.stringify(check.units))
  assert(!('source' in b))
  let last=0
  for(const [j,[n,title,topics]] of b.units.entries()){
   assert(n>last,e.id+b.key+title);last=n;assert(topics.length>0,title);units++
   for(const id of topics){
    const g=indexedTopics.get(id)
    assert(g.levels.has(+b.key[0])&&g.terms.has(title)&&g.refs.some(r=>r.key===e.id+'-'+b.key+'-'+j))
    if(id.startsWith('play:'))assert(labByKey.has(id.slice(5)))
    else assert(gradeOK(byId.get(id),+b.key[0]))
    ids.add(id);used.add(id);links++
   }
  }
 }
 result[e.id]={volumes:e.books.length,units,links,distinct:ids.size}
}
for(const g of bookGames){assert.equal(typeof g.mount,'function');assert(used.has('play:'+g.id),g.title)}
for(const [q,id] of [['分一分','l-sort'],['二年级分类与整理','l-sort'],['五年级鸡兔同笼','chicken'],['圆柱展开','g-cylinder-wall'],['圆柱的展开图','g-cylinder-wall'],['圆柱体的侧面展开图','g-cylinder-wall'],['圆柱表面积','g-cylinder-surface'],['24时计时法','l-day'],['看钟','l-elapsed']])assert(matchWords(lessonSearch.get(id),searchTerms(q)),q)
for(const [q,id] of [['猜数游戏',1],['七巧板',3],['图书排序',9],['黄金比',5],['五子棋',13],['一庹',14],['一拃',14],['身体上的尺子',14],['应用题',15],['读题',15]])assert(playMatches(searchTerms(q)).some(q=>q.id==='books-'+id))
for(const m of all)assert(gradeOK(m,m.grade))
result.editions=byVolume.size+editions.reduce((s,e)=>s+e.books.length,0)
console.log(result)
