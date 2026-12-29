// independent: works only from the list of entries in r50.js, no app code
const it=[...Array(12)].map((_,i)=>({q:40,c:70+i*12.25,sold:0}));const ev=[];
for(let k=1;k<=6;k++)[...Array(5)].forEach((_,j)=>{const i=(k+j)%12,q=10+j+k,r=70+j*3.35,g=q*r,net=(j===2?g*0.95:j===3?g-12.5:g)*(k===4?0.98:1);ev.push([k,0,i,q+(j===4?1:0),net,g,q])});
for(let k=1;k<=14;k++)[...Array(1+k%5)].forEach((_,j)=>ev.push([6+k,1,(k*2+j)%12,-(1+j*1.5)]));
ev.push([24,1,1,-2]); // the credit note is only a draft in r50, never saved
const run=old=>{const s=it.map(x=>({q:x.q,v:x.q*x.c}));for(const e of ev.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1])){const x=s[e[2]];if(e[1]===0){x.q+=e[3];x.v+=old?e[5]:e[4]}else{const c=x.v/x.q;x.q+=e[3];x.v+=c*e[3]}}return s.reduce((a,x)=>a+x.v,0)};
console.log('average cost: at gross rates',run(1).toFixed(2),' at net cost',run(0).toFixed(2));
// last rate: every piece in hand at the newest purchase price
const last=old=>{const c=it.map(x=>x.c),q=it.map(x=>x.q);ev.forEach(e=>{q[e[2]]+=e[3];if(e[1]===0)c[e[2]]=old?e[5]/e[6]:e[4]/e[3]});return q.reduce((a,x,i)=>a+x*c[i],0)};
console.log('last price: gross',last(1).toFixed(2),' net',last(0).toFixed(2));
// layers, first in first out
const fifo=old=>{const L=it.map(x=>[[x.q,x.c]]);for(const e of ev.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1])){const l=L[e[2]];if(e[3]>0&&e[1]===0)l.push([e[3],(old?e[5]:e[4])/e[3]]);else if(e[3]>0)l.unshift([e[3],l[0][1]]);else{let q=-e[3];while(q>1e-9){const t=Math.min(q,l[0][0]);l[0][0]-=t;q-=t;if(l[0][0]<1e-9)l.shift()}}}return L.flat().reduce((a,x)=>a+x[0]*x[1],0)};
console.log('first in first out: gross',fifo(1).toFixed(2),' net',fifo(0).toFixed(2));
