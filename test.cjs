const assert=require('node:assert/strict'),fs=require('fs')
global.nav={};global.topbar={};global.out={};global.document={};global.scrollTo=()=>{}
eval(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+ `
assert.equal(days.length,366);assert.equal(v('rent0'),13000);assert.equal(v('rent1h0'),1450);assert.equal(v('fx'),21.263);assert(Math.abs(sum(D[1],'net')-17614)<1e-5);assert.equal(db.norm.flat().flat().filter(Number.isFinite).length,96);assert.equal(refs.length,39);console.log(basket(0),basket(1),sum(D[0],'cost'),sum(D[1],'cost'))
for(let i of [0,1])assert(Math.abs(sum(D[i],'income')-2*sum(D[i],'net'))<1e-6)
assert.equal(costs(0)[0],13000);assert.equal(costs(1)[0],1450)
assert.equal(basket(0).toFixed(2),'4664.70')
p={second1:1000,mxOption:1,size:94,housingES:1};render()
assert.equal(costs(0)[0],12000);assert.equal(costs(1)[0],2209)
assert(Math.abs(sum(D[1],'income')-29614)<1e-6)
p={};render()
for(let t=0;t<16;t++){go(t);assert.ok(out.innerHTML.length>100);assert(!out.innerHTML.includes('NaN'))}
for(let r=0;r<5;r++){p.r=r;render();assert(Math.abs(sum(D[1],'gross')-pay[r]*14)<1e-6)}
p={partner:0,date:'2025-03-01',g01:2,g11:1,tax1:12,ss1:5,rent1h0:600,fx:20};render()
assert.equal(days.length,365)
assert.equal(D[1].filter(x=>x.guard).length,36)
assert.equal(sum(D[1],'bonus'),12*(2*17*12.5+24*14.87))
assert(Math.abs(D[1].at(-1).total-(21357.7+sum(D[1],'bonus'))*.83+7200+12*(178.07+14.33+32.2+32.7+46.68+basket(1)))<1e-6)
for(let x of D.flat())assert.equal(x.z.length,96)
p.bio0='<img src=x>';go(15);assert(!out.innerHTML.includes('<img'))
console.log('OK · 16 vistas, 365/366, 5 salarios, guardias, neto, renta, agenda, escape')
`)



