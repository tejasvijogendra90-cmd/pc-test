// a one page PDF with a password (demo123), written by hand so that no extra program is needed
const crypto=require('crypto');
module.exports=function(lines,pass){
 const md5=b=>crypto.createHash('md5').update(b).digest(),PAD=Buffer.from('28BF4E5E4E758A4164004E56FFFA01082E2E00B6D0683E802F0CA9FE6453697A','hex'),pad=s=>Buffer.concat([Buffer.from(s,'latin1'),PAD]).subarray(0,32);
 const rc4=(k,d)=>{const S=[...Array(256).keys()];let j=0;for(let i=0;i<256;i++){j=(j+S[i]+k[i%k.length])&255;[S[i],S[j]]=[S[j],S[i]]}let i=0;j=0;return Buffer.from(d.map(b=>{i=(i+1)&255;j=(j+S[i])&255;[S[i],S[j]]=[S[j],S[i]];return b^S[(S[i]+S[j])&255]}))};
 const ID=md5(Buffer.from('demo')),P=-4,O=rc4(md5(pad(pass)).subarray(0,5),pad(pass)),pb=Buffer.alloc(4);pb.writeInt32LE(P);const key=md5(Buffer.concat([pad(pass),O,pb,ID])).subarray(0,5),U=rc4(key,PAD);
 const okey=n=>md5(Buffer.concat([key,Buffer.from([n&255,n>>8&255,n>>16&255,0,0])])).subarray(0,10);
 const txt=Buffer.from('BT\n'+lines.map(([x,y,s,z])=>`/F1 ${z||10} Tf 1 0 0 1 ${x} ${y} Tm (${s.replace(/[()\\]/g,'\\$&')}) Tj`).join('\n')+'\nET','latin1'),enc=rc4(okey(4),txt),hex=b=>'<'+b.toString('hex')+'>';
 const parts=[],off=[];let len=0;const w=b=>{b=Buffer.isBuffer(b)?b:Buffer.from(b,'latin1');parts.push(b);len+=b.length},obj=(n,f)=>{off[n]=len;w(n+' 0 obj\n');f();w('\nendobj\n')};
 w('%PDF-1.4\n');obj(1,()=>w('<</Type/Catalog/Pages 2 0 R>>'));obj(2,()=>w('<</Type/Pages/Kids[3 0 R]/Count 1>>'));obj(3,()=>w('<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>'));obj(4,()=>{w(`<</Length ${enc.length}>>\nstream\n`);w(enc);w('\nendstream')});obj(5,()=>w('<</Type/Font/Subtype/Type1/BaseFont/Courier>>'));obj(6,()=>w(`<</Filter/Standard/V 1/R 2/O ${hex(O)}/U ${hex(U)}/P ${P}>>`));
 const x=len;w('xref\n0 7\n0000000000 65535 f \n');for(let i=1;i<7;i++)w(String(off[i]).padStart(10,'0')+' 00000 n \n');w(`trailer\n<</Size 7/Root 1 0 R/Encrypt 6 0 R/ID[${hex(ID)}${hex(ID)}]>>\nstartxref\n${x}\n%%EOF`);return Buffer.concat(parts)};
