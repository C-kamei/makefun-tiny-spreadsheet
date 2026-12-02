import*as fs from'node:fs';const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[VE,NA,NM,DV,NE,RF,CI]='#VALUE! #N/A #NUM! #DIV/0! #NAME? #REF! #CIRC!'.split(' ').map(c=>({e:c}));
const th=e=>{throw e},isE=v=>v?.e!==undefined,fl=Math.floor;const R='\\$?[A-Z]\\$?[1-9]\\d?\\d?';const RX=new RegExp('\\s*(?:(\\d+\\.?\\d*)|("(?:[^"]|"")*")|('+R+'(?::'+R+')?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))','gy');
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];let RL;const dy=(y,m,d)=>{const e=fl((y-=m<=2?1:0)/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m>2?m-3:m+9)+2)/5)+d-1-719468};const cv=z=>{const e=fl((z+=719468)/146097),de=z-e*146097,o=fl((de-fl(de/1460)+fl(de/36524)-fl(de/146096))/365),d2=de-(365*o+fl(o/4)-fl(o/100)),mp=fl((5*d2+2)/153),m=mp+(mp<10?3:-9);return[o+e*400+(m<=2?1:0),m,d2-fl((153*mp+2)/5)+1]};
const EP=dy(1899,12,30);function wb(text){
const ng=(o,f)=>()=>{const v=f();return o==='+'?v:-N(v)};const pg=f=>()=>N(f())/100;const bn2=(op,f,h)=>()=>{const a=f();let b;try{b=h()}catch(e){b=e}if(op==='&')return T(a)+T(b);if('<>='.includes(op[0])){const o=o2(a,b);return o<0?op[0]==='<':o>0?op[0]==='>'||op==='<>' :op==='='||op==='<='||op==='>='}const x=N(a),y=N(b),r={'+':x+y,'-':x-y,'*':x*y}[op];if(r!==undefined)return fn(r);if(op==='/')return y===0?th(DV):fn(x/y);x===0&&y<=0&&th(y?DV:NM);const p=Math.pow(x,y);return Number.isNaN(p)?th(NM):fn(p)};
function ps(s){RL=[];
const T=[...s.matchAll(RX)];
let i=0;const op=v=>T[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(o.includes(T[i]?.[5])){const p=T[i++][5];a=bn2(p,a,n())}return a};
const prim=()=>{
const t=T[i++];
if(t[1]!==undefined)return()=>+t[1];
if(t[2]!==undefined)return()=>t[2].slice(1,-1).replaceAll('""','"');
if(t[3]!==undefined){const p=t[3].replaceAll('$','').split(':'),a=rc(p[0]),b=p[1]?rc(p[1]):a;if(a[0]>b[0])[a[0],b[0]]=[b[0],a[0]];if(a[1]>b[1])[a[1],b[1]]=[b[1],a[1]];const q=[...a,...b,p[1]?0:1],f=()=>q[4]?g(q[0],q[1]):th(VE);RL.push(q);return(f.r=q,f)}
if(t[4]!==undefined){
const w=t[4].toUpperCase();
if(op('(')){i++;const a=[];while(!op(')')){a.push(cmp());if(!op(','))break;i++}i++;return()=>Object.hasOwn(F2,w)?F2[w](a):NE}
return()=>w==='TRUE'?true:w==='FALSE'?false:NE;
}
const e=cmp();return i++,e;};
const un=()=>op('-')||op('+')?ng(T[i++][5],un()):prim();const pc=()=>{let a=un();while(op('%')){i++;a=pg(a)}return a};
let cmp=pc;for(const o of['^','*/','+-','&','= <> < > <= >='])cmp=bin(cmp,o);return cmp();
}
const C={};for(const l of text.split('\n')){
if(!l)continue;const[ref,s]=l.split('\t'),[c,r]=rc(ref),x={ref,c,r};
if(s[0]==='='){x.a=ps(s.slice(1));x.u=RL}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C[r*32+c]=x;}
const F=Object.values(C).filter(x=>x.a);for(const f of F){f.d=[];for(const q of f.u){if(q[4]){const g=C[q[1]*32+q[0]];g&&g.a&&f.d.push(g)}else f.d.push(...F.filter(h=>h.c>=q[0]&&h.c<=q[2]&&h.r>=q[1]&&h.r<=q[3]))}}
const cc=new Set();for(const f of F){const s=new Set([f]),t=[...f.d];while(t.length){const w=t.pop();if(w===f){cc.add(f);break}if(!s.has(w)){s.add(w);t.push(...w.d)}}}
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='string'?(m=>m?+m[1]/(m[3]?100:1):th(VE))(NT.exec(v)):isE(v)?th(v):+v;
const T=v=>typeof v=='number'?''+ +v.toPrecision(15):typeof v=='string'?v:v===null?'':isE(v)?th(v):v?'TRUE':'FALSE';
const B=v=>typeof v=='string'?/^(true|false)$/i.test(v)?v.toLowerCase()==='true':th(VE):isE(v)?th(v):typeof v=='number'?v!==0:v;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,o)=>v??(typeof o=='number'?0:typeof o=='string'?'':false);
const o2=(a,b)=>{isE(a)&&th(a);isE(b)&&th(b);a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0};
const fn=x=>Number.isFinite(x)?x:th(NM);
const ia=a=>Math.trunc(N(a()));
const g=(c,r)=>{const x=C[r*32+c];if(!x||!x.a)return x?x.v:null;if(cc.has(x))return CI;if(x.v===undefined){try{x.v=x.a()}catch(e){x.v=e}x.v??=0}return x.v};
const cs=(c1,r1,c2,r2)=>{const o=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(g(c,r));return o};
const nm=a=>{const o=[];for(const n of a){const q=n.r;if(q){for(const v of cs(...q)){isE(v)&&th(v);if(typeof v=='number')o.push(v)}}else o.push(N(n()))}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=o2(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const sd=(a,l)=>{if(!a.length||a.length>2)th(VE);const t=T(a[0]());const n=a.length===2?ia(a[1]):1;n<0&&th(VE);return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{a.length!==1&&th(VE);const n=fl(N(a[0]()));(n<61||n>2958465)&&th(NM);return cv(n+EP)[k]};
const sm=a=>{const x=nm(a);let s=0;for(const v of x)s+=v;return[s,x.length]};
const ex=(a,h)=>{const x=nm(a);let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m};
const vl=a=>{const v=a[0]();isE(v)&&th(v);v===null&&th(NA);return v};
const F2={
SUM:a=>fn(sm(a)[0]),AVERAGE:a=>{const x=sm(a);return x[1]?fn(x[0]/x[1]):th(DV)},MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=x.r;if(q){for(const v of cs(...q))if(typeof v=='number')n++}else{let v;try{v=x()}catch{continue}if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NT.exec(v))n++}}return n},
IF:a=>{if(a.length<2||a.length>3)th(VE);const c=B(a[0]());return c?a[1]():a.length===3?a[2]():false},
VLOOKUP:a=>{if(a.length<3||a.length>4)th(VE);const v=vl(a);const q=a[1].r;q||th(VE);const c=ia(a[2]);const p=a.length===4?B(a[3]()):true;c<1&&th(VE);c>q[2]-q[0]+1&&th(RF);const k=lk(v,cs(q[0],q[1],q[0],q[3]),p?1:0);k<0&&th(NA);return g(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)th(VE);const q=a[0].r;q||th(VE);let r=ia(a[1]),c=1;if(a.length===3)c=ia(a[2]);else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}(r<1||c<1)&&th(VE);(r>q[3]-q[1]+1||c>q[2]-q[0]+1)&&th(RF);return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)th(VE);const v=vl(a);const q=a[1].r;q||th(VE);let t=1;if(a.length===3)t=Math.sign(ia(a[2]));if(q[1]!==q[3]&&q[0]!==q[2])th(NA);const k=lk(v,cs(...q),t);k<0&&th(NA);return k+1},
CONCAT:a=>{let s='';for(const x of a){const q=x.r;for(const v of q?cs(...q):[x()])s+=T(v)}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{a.length!==1&&th(VE);return T(a[0]()).length},
DATE:a=>{a.length!==3&&th(VE);const y=ia(a[0]),m=ia(a[1]),d=ia(a[2]);(y<1900||y>9999)&&th(NM);const mo=y*12+m-1,yy=fl(mo/12),s=dy(yy,mo-yy*12+1,1)+d-1-EP;(s<61||s>2958465)&&th(NM);return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),
};const fmt=v=>isE(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v);return F.map(x=>x.ref+'\t'+fmt(g(x.c,x.r))+'\n').join('');}for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
