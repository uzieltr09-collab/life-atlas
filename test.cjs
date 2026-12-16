const assert=require('node:assert/strict'),fs=require('fs')
global.nav={};global.topbar={};global.out={};global.document={};global.scrollTo=()=>{}
eval(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+ `
assert.equal(days.length,366);
go(7);assert(out.innerHTML.includes('Robo en casa')&&out.innerHTML.includes('Muertes viales'))
assert.deepEqual(commuteLight([],0),[0,0,0,0,null])
let z=Array(96).fill(0);z[0]=z[48]=z[95]=2
assert.deepEqual(commuteLight([{date:days[0],travel:.75,z}],1).slice(0,4),[1,.25,.25,.5])
period.map(commuteLight).forEach((a,i)=>assert(a[3]<=sum(period[i],'travel')&&a[4]<=100))
go(0);
for(let i of [0,1]){
let a=D[i],b=simulate(i,true)
console.log(i,JSON.stringify({shifts:a.filter(x=>x.guard).length,weekend:a.filter(x=>x.guard&&x.weekend).length,bonus:sum(a,'bonus'),net:sum(a,'net'),work:sum(a,'work'),free:sum(a,'free'),noWork:sum(b,'work'),noFree:sum(b,'free')}))
assert.equal(a.filter(x=>x.guard).length,i?55:83)
assert(!a.some(x=>x.guard&&x.m===8))
assert(a.every((x,j)=>!x.guard||!a[j+1]?.guard))
assert(sum(a,'work')>sum(b,'work'))
assert(sum(a,'free')<sum(b,'free'))
assert(Math.abs(sum(a,'net')-(i?17614+sum(a,'bonus')*8267/12853:6509.52*12))<1e-5)
assert(a.every(x=>['work','travel','sleep','care','study','train','social','home','free'].reduce((n,k)=>n+x[k],0)===24))
}
for(let t=0;t<16;t++){go(t);assert(!out.innerHTML.includes('NaN'))}
p={auto0:0,auto1:0};render();assert.equal(v('rent0'),13000);assert.equal(v('rent1h0'),1450);assert.equal(v('fx'),21.263);assert(Math.abs(sum(D[1],'net')-17614)<1e-5);assert.equal(db.norm.flat().flat().filter(Number.isFinite).length,96);assert.equal(refs.length,53);console.log(basket(0),basket(1),sum(D[0],'cost'),sum(D[1],'cost'))
for(let i of [0,1])assert(Math.abs(sum(D[i],'income')-2*sum(D[i],'net'))<1e-6)
assert.equal(costs(0)[0],13000);assert.equal(costs(1)[0],1450)
assert.equal(basket(0).toFixed(2),'4664.70')
p={auto1:0,second1:1000,mxOption:1,size:94,housingES:1};render()
assert.equal(costs(0)[0],12000);assert.equal(costs(1)[0],2209)
assert(Math.abs(sum(D[1],'income')-29614)<1e-6)
p={auto1:0};render()
for(let t=0;t<16;t++){go(t);assert.ok(out.innerHTML.length>100);assert(!out.innerHTML.includes('NaN'))}
for(let r=0;r<5;r++){p.r=r;render();assert(Math.abs(sum(D[1],'gross')-pay[r]*14)<1e-6)}
p={auto1:0,partner:0,date:'2025-03-01',g01:2,g11:1,tax1:12,ss1:5,rent1h0:600,fx:20};render()
assert.equal(days.length,365)
assert.equal(D[1].filter(x=>x.guard).length,36)
assert.equal(sum(D[1],'bonus'),12*(2*17*12.5+24*14.87))
assert(Math.abs(D[1].at(-1).total-(21357.7+sum(D[1],'bonus'))*.83+7200+12*(178.07+14.33+32.2+32.7+46.68+basket(1)))<1e-6)
for(let x of D.flat())assert.equal(x.z.length,96)
p.bio0='<img src=x>';go(15);assert(!out.innerHTML.includes('<img'))
console.log('OK · 16 vistas, 365/366, 5 salarios, guardias, neto, renta, agenda, escape')
`)



