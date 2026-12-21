// Blender recipes, listed so that each comes before anything it uses
const R={
"Turpentine":"10 Super Smoothie,10 Caustic Wax,100 Star Jelly,1000 Honeysuckle",
"Super Smoothie":"3 Neonberry,3 Star Jelly,3 Purple Potion,6 Tropical Drink",
"Loaded Dice":"3 Smooth Dice,3 Hard Wax,3 Oil,1 Glue",
"Smooth Dice":"3 Field Dice,3 Soft Wax,3 Whirligig,3 Oil",
"Field Dice":"1 Soft Wax,1 Whirligig,1 Red Extract,1 Blue Extract",
"Caustic Wax":"5 Hard Wax,5 Enzymes,25 Neonberry,5252 Royal Jelly",
"Swirled Wax":"3 Hard Wax,9 Soft Wax,6 Purple Potion,3333 Royal Jelly",
"Hard Wax":"3 Soft Wax,3 Enzymes,33 Bitterberry,33 Royal Jelly",
"Soft Wax":"5 Honeysuckle,1 Oil,1 Enzymes,10 Royal Jelly",
"Star Jelly":"100 Royal Jelly,3 Glitter",
"Tropical Drink":"10 Coconut,2 Enzymes,2 Oil",
"Purple Potion":"3 Neonberry,3 Red Extract,3 Blue Extract,3 Glue",
"Glitter":"25 Moon Charm,1 Magic Bean",
"Moon Charm":"5 Pineapple,5 Gumdrops,1 Royal Jelly",
"Glue":"50 Gumdrops,10 Royal Jelly",
"Gumdrops":"3 Blueberry,3 Strawberry,3 Pineapple",
"Red Extract":"50 Strawberry,10 Royal Jelly",
"Blue Extract":"50 Blueberry,10 Royal Jelly",
"Enzymes":"50 Pineapple,10 Royal Jelly",
"Oil":"50 Sunflower Seed,10 Royal Jelly"};
// Shop: [color, [item, honey, materials]]
const S={
"End-game masks":["#f5c542",[
["Diamond Mask","5B","250 Blue Extract,150 Oil,100 Glitter,5 Diamond Egg,1 Comforting Vial"],
["Demon Mask","5B","500 Stinger,250 Red Extract,150 Enzymes,100 Glue,1 Invigorating Vial"],
["Gummy Mask","5B","250 Glue,100 Enzymes,100 Oil,100 Glitter,1 Satisfying Vial"]]],
"Noob Shop":["#8bd450",[
["Helmet","30K","5 Pineapple,1 Moon Charm"],["Belt Pocket","14K","10 Sunflower Seed"],["Basic Boots","4.4K","3 Sunflower Seed,3 Blueberry"]]],
"Pro Shop":["#ff9f43",[
["Propeller Hat","2.5M","25 Gumdrops,100 Pineapple,5 Moon Charm"],["Brave Guard","300K","3 Stinger"],["Hasty Guard","300K","5 Moon Charm"],["Bomber Guard","300K","25 Sunflower Seed"],["Looker Guard","300K","25 Sunflower Seed"],["Belt Bag","440K","50 Pineapple,50 Sunflower Seed,3 Stinger"],["Hiking Boots","2.2M","50 Blueberry,50 Strawberry"],["Paper Planter","25K","1 Sunflower Seed"]]],
"Mountain Top Shop":["#38d9c0",[
["Beekeeper’s Mask","20M","5 Enzymes,3 Glue,1 Glitter"],["Beekeeper’s Boots","15M","5 Oil,3 Blue Extract,3 Red Extract"],["Mondo Belt Bag","12.4M","150 Pineapple,150 Sunflower Seed,10 Stinger,1 Soft Wax"],["Porcelain Port-O-Hive","250M","3 Glitter,3 Soft Wax,10 Moon Charm"]]],
"Blue HQ":["#4a9eff",[
["Blue Guard","1M","50 Blueberry,1 Royal Jelly,3 Moon Charm"],["Elite Blue Guard","5M","3 Blue Extract,50 Blueberry,5 Royal Jelly,15 Moon Charm"],["Bucko Guard","30M","10 Blue Extract,100 Blueberry,5 Glue,75 Moon Charm"],["Blue Port-O-Hive","12.5M","2 Blue Extract,2 Soft Wax"],["Bubble Mask","100M","500 Blueberry,50 Blue Extract,25 Oil,15 Glitter"],["Blue Clay Planter","10M","5 Magic Bean,15 Blue Extract,20 Soft Wax"],["Hydroponic Planter","750B","75 Magic Bean,750 Blue Extract,500 Soft Wax,25 Caustic Wax,1 Turpentine"],["Tide Popper","2.5T","1500 Blue Extract,150 Stinger,150 Tropical Drink,75 Swirled Wax,50 Super Smoothie,3 Comforting Vial"]]],
"Red HQ":["#ff5c6c",[
["Red Guard","750K","50 Strawberry,1 Royal Jelly,1 Stinger"],["Elite Red Guard","5M","3 Red Extract,50 Strawberry,5 Royal Jelly,5 Stinger"],["Riley Guard","30M","10 Red Extract,100 Strawberry,5 Glue,25 Stinger"],["Red Port-O-Hive","12.5M","2 Red Extract,2 Soft Wax"],["Fire Mask","100M","500 Strawberry,50 Red Extract,25 Enzymes,15 Glue"],["Red Clay Planter","10M","5 Magic Bean,15 Red Extract,20 Soft Wax"],["Heat-Treated Planter","750B","75 Magic Bean,750 Red Extract,150 Hard Wax,25 Swirled Wax,1 Turpentine"],["Dark Scythe","2.5T","1500 Red Extract,150 Stinger,100 Hard Wax,50 Caustic Wax,50 Super Smoothie,3 Invigorating Vial"]]],
"Badge Bearer’s Guild":["#b794f6",[
["Honeycomb Belt","75M","50 Enzymes,50 Glue,25 Oil"],["Honey Mask","100M","9999 Treat,50 Oil,25 Enzymes,5 Gold Egg"],["Cobalt Guard","200M","100 Blue Extract,100 Stinger,50 Enzymes,25 Glitter"],["Crimson Guard","200M","100 Red Extract,100 Stinger,50 Oil,25 Glitter"]]],
"Dapper Bear’s Shop":["#d2a679",[
["Plastic Planter","750K","3 Magic Bean,1 Soft Wax"],["Candy Planter","5M","5 Magic Bean,30 Gumdrops,3 Jelly Beans,5 Soft Wax"],["Tacky Planter","50M","10 Magic Bean,1 Purple Potion,5 Hard Wax,20 Soft Wax"],["Pesticide Planter","750M","25 Magic Bean,25 Neonberry,15 Glue,3 Caustic Wax,10 Hard Wax"],["The Planter Of Plenty","100T","500 Magic Bean,100 Super Smoothie,100 Swirled Wax,100 Caustic Wax,25 Turpentine"]]],
"Petal Shop":["#ff85c0",[
["Petal Wand","1.5B","1 Spirit Petal,10 Star Jelly,25 Glitter,75 Enzymes"],["Petal Belt","15B","1 Spirit Petal,25 Star Jelly,50 Glitter,100 Glue"],["Petal Planter","5T","100 Magic Bean,100 Glitter,250 Soft Wax,50 Swirled Wax,25 Super Smoothie"]]],
"Coconut Cave":["#c98d5c",[
["Coconut Clogs","10B","150 Coconut,50 Tropical Drink,100 Glue,100 Oil,1 Refreshing Vial"],["Coconut Canister","25B","250 Coconut,150 Tropical Drink,150 Red Extract,150 Blue Extract,2 Refreshing Vial"],["Coconut Belt","7.5T","500 Coconut,1500 Tropical Drink,200 Purple Potion,200 Hard Wax,3 Turpentine,3 Refreshing Vial"]]],
"Gummy Bear’s Lair":["#e95bd5",[
["Gummy Boots","100B","500 Glue,250 Glitter,250 Red Extract,250 Blue Extract,1 Satisfying Vial,1 Motivating Vial"],["Gummyballer","10T","1500 Glue,2000 Gumdrops,50 Caustic Wax,50 Super Smoothie,5 Turpentine,3 Satisfying Vial"]]]};

const parse=s=>s.split(',').map(p=>{const i=p.indexOf(' ');return [p.slice(i+1),+p.slice(0,i)]});
function calc(mats,own){
  const need={},steps=[],base={};
  for(const [m,q] of mats) need[m]=q;
  for(const m in R){
    const make=Math.max(0,(need[m]||0)-(own[m]||0));
    if(!make) continue;
    const ing=parse(R[m]).map(([n,q])=>[n,q*make]);
    for(const [n,q] of ing) need[n]=(need[n]||0)+q;
    steps.unshift([m,make,ing]);
  }
  for(const m in need) if(!R[m]) base[m]=Math.max(0,need[m]);
  return {steps,base};
}
function crafted(mats){
  const seen=new Set();
  const walk=list=>list.forEach(([n])=>{if(R[n]&&!seen.has(n)){seen.add(n);walk(parse(R[n]))}});
  walk(mats);return [...seen];
}

if(typeof document!=='undefined'){
const $=id=>document.getElementById(id), fmt=n=>n.toLocaleString('en-US');
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
let color,item;
const pick=(box,label,c,fn)=>{const b=el('button',label,'btn');b.type='button';b.style.setProperty('--c',c);b.setAttribute('aria-pressed','false');
  b.onclick=()=>{[...box.children].forEach(x=>x.setAttribute('aria-pressed',x===b));fn()};box.append(b)};
for(const [shop,[c,list]] of Object.entries(S)) pick($('shops'),shop,c,()=>{
  color=c;$('items').replaceChildren();$('itemsBox').hidden=false;$('ownBox').hidden=true;$('out').replaceChildren();
  list.forEach(it=>pick($('items'),it[0],c,()=>choose(it)));
});
function choose(it){
  item=it;$('out').replaceChildren();$('ownBox').hidden=false;
  const box=$('own');box.style.setProperty('--c',color);box.replaceChildren();
  const list=crafted(parse(it[2]));
  if(!list.length) box.append(el('p','This item uses no Blender materials. Press Calculate to see its cost.'));
  list.forEach(m=>{const row=el('label',null,'row'),i=el('input');i.type='number';i.min=0;i.step=1;i.inputMode='numeric';i.placeholder='0';i.dataset.m=m;i.oninput=()=>$('out').replaceChildren();row.append(el('span',m),i);box.append(row)});
}
function section(title,rows){
  const b=el('div',null,'box');b.style.setProperty('--c',color);b.append(el('h3',title));
  rows.forEach(([name,val,note])=>{const r=el('div',null,'row'),l=el('span',name);if(note)l.append(el('small',note));r.append(l,el('b',val));b.append(r)});
  return b;
}
$('go').onclick=()=>{
  const own={};$('own').querySelectorAll('input').forEach(i=>own[i.dataset.m]=Math.max(0,Math.floor(+i.value||0)));
  const mats=parse(item[2]),{steps,base}=calc(mats,own);
  const left=mats.map(([n,q])=>[n,Math.max(0,q-(own[n]||0))]).filter(x=>x[1]);
  const rows=a=>a.map(([n,q])=>[n,fmt(q)]);
  const out=$('out');out.replaceChildren(el('h2',item[0]),section('Total cost',[['Honey',item[1]],...rows(mats)]),
    section('Still needed',left.length?rows(left):[['You have every material','✓']]));
  if(steps.length) out.append(section('Blender steps, in order',steps.map(([m,q,ing])=>[m,fmt(q),ing.map(([n,v])=>fmt(v)+' '+n).join(', ')])));
  const g=Object.entries(base).filter(x=>x[1]);
  if(g.length) out.append(section('Base items to gather',rows(g)));
  out.scrollIntoView({behavior:'smooth'});
};
}
if(typeof module!=='undefined') module.exports={R,S,calc,parse};
