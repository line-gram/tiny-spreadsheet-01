import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
let m;
const v=['#VALUE!'],d=['#DIV/0!'],f=['#REF!'],n=['#NAME?'],k=['#N/A'],w=['#NUM!'],z=['#CIRC!'];
const Q=x=>Array.isArray(x)&&typeof x[0]=='string';
const J=x=>isFinite(x)?x:w;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=x=>typeof x=='number'?x:x===null?0:Q(x)?x:typeof x=='boolean'?(x?1:0):(m=NT.exec(x))?m[2]=='%'?+m[1]/100:+m[1]:v;
const T=x=>typeof x=='string'?x:x===null?'':Q(x)?x:typeof x=='boolean'?(x?'TRUE':'FALSE'):String(+x.toPrecision(15));
const B=x=>typeof x=='boolean'?x:Q(x)?x:x===null?false:typeof x=='number'?x!==0:(m=x.toUpperCase())=='TRUE'?true:m=='FALSE'?false:v;
const R=x=>typeof x=='number'?0:typeof x=='string'?1:2;
const Z=(a,b)=>{if(a===null&&b===null)return 0;a=a===null?(typeof b=='number'?0:typeof b=='string'?'':false):a;b=b===null?(typeof a=='number'?0:typeof a=='string'?'':false):b;const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();return(a>b)-(a<b)}return(a>b)-(a<b)};
const W=x=>Q(x)?x:Math.trunc(x);
const P=Date.UTC(1899,11,30);
const D=(y,mo,da)=>(Date.UTC(y,mo-1,da)-P)/864e5;
const C=s=>new Date(P+s*864e5).toISOString().slice(0,10).split('-').map(Number);
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const G=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const K=s=>{const t=[];for(TR.lastIndex=0;TR.lastIndex<s.length;){if(/^\s*$/.test(s.slice(TR.lastIndex)))break;if((m=TR.exec(s))===null)throw 0;t.push([m[1]?0:m[2]?1:m[3]?2:m[4]?3:4,m[1]||m[2]||m[3]||m[4]||m[5]])}return t};
const Y=s=>{
const t=K(s);let i=0;
const o=x=>t[i]&&t[i][0]==4&&t[i][1]==x;
const A={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const p=(q=0)=>{
let a=o('-')||o('+')?['u',t[i++][1],p(6)]:r();
while(o('%')){i++;a=['p',a]}
while(t[i]&&t[i][0]==4&&A[t[i][1]]>=q){const x=t[i++][1];a=['b',x,a,p(A[x]+1)]}
return a};
const r=()=>{
const x=t[i++];
if(!x)throw 0;
if(x[0]==0)return['l',+x[1]];
if(x[0]==1)return['l',x[1].slice(1,-1).replaceAll('""','"')];
if(x[0]==2){const s=x[1].replaceAll('$','').split(':'),u=G(s[0]);if(!s[1])return['r',u[0],u[1]];const h=G(s[1]);return['g',Math.min(u[0],h[0]),Math.min(u[1],h[1]),Math.max(u[0],h[0]),Math.max(u[1],h[1])]}
if(x[0]==3){const w=x[1].toUpperCase();if(o('(')){i++;const a=[];while(!o(')')){a.push(p());if(!o(','))break;i++}if(!o(')'))throw 0;i++;return['f',w,a]}return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['n',w]}
if(x[1]=='('){const a=p();if(!o(')'))throw 0;i++;return a}
throw 0};
const z=p();
if(i<t.length)throw 0;
return z};
const U=text=>{
const M=new Map(),L=[];
for(const l of text.split('\n')){
if(l==='')continue;
const[q,s]=l.split('\t'),c=q.charCodeAt(0)-64,r=+q.slice(1),x={c,r,k:q};
if(s[0]==='='){x.a=Y(s.slice(1));L.push(x)}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:+s==s?+s:s;
M.set(r*32+c,x)}
const A=new Map();
for(const f of L){
const o=new Set();
const E=n=>{const k=n[0];if(k=='r'||k=='g'){const a=k=='r'?[0,n[1],n[2],n[1],n[2]]:n;for(const g of L)if(g.c>=a[1]&&g.c<=a[3]&&g.r>=a[2]&&g.r<=a[4])o.add(g)}else if(k=='b'){E(n[2]);E(n[3])}else if(k=='u')E(n[2]);else if(k=='p')E(n[1]);else if(k=='f')for(const a of n[2])E(a)};
E(f.a);
A.set(f,[...o])}
const S=new Set();
for(const f of L){
const s=new Set(),q=[...A.get(f)];
while(q.length){const g=q.pop();if(g===f){S.add(f);break}if(s.has(g))continue;s.add(g);for(const h of A.get(g))q.push(h)}}
const g=(c,r)=>{
const x=M.get(r*32+c);
if(!x)return null;
if(!x.a)return x.v;
if(S.has(x))return z;
if(x.m===undefined){const q=V(x.a);x.m=q===null?0:q}
return x.m};
const j=x=>x[0]=='g'?[x[1],x[2],x[3],x[4]]:x[0]=='r'?[x[1],x[2],x[1],x[2]]:null;
const H=r=>{const o=[];for(let y=r[1];y<=r[3];y++)for(let c=r[0];c<=r[2];c++)o.push(g(c,y));return o};
const b=a=>{const o=[];for(const x of a){const r=j(x);if(r!==null){for(const t of H(r)){if(Q(t))return t;if(typeof t=='number')o.push(t)}}else{const t=N(V(x));if(Q(t))return t;o.push(t)}}return o};
const i=(x,s,t)=>{let u=-1;for(let q=0;q<s.length;q++){const r=s[q];if(r===null||Q(r)||R(r)!==R(x))continue;const o=Z(r,x);if(t===0){if(o===0)return q}else if(t===1?o<=0:o>=0)u=q;else break}return u};
const y=(a,b)=>{if(a.length<1||a.length>2)return v;const t=T(V(a[0]));if(Q(t))return t;const c=a.length===2?W(N(V(a[1]))):1;if(Q(c))return c;if(c<0)return v;return b?t.slice(0,c):c===0?'':t.slice(-c)};
const p=(a,b)=>{if(a.length!==1)return v;let x=N(V(a[0]));if(Q(x))return x;x|=0;if(x<61||x>2958465)return w;return C(x)[b]};
const q=(a,t)=>{const x=b(a);if(Q(x))return x;let s=x.length?x[0]:0;for(const y of x)if(t?y>s:y<s)s=y;return s};
const X={
SUM:a=>{const x=b(a);if(Q(x))return x;let s=0;for(const y of x)s+=y;return J(s)},
AVERAGE:a=>{const x=b(a);if(Q(x))return x;if(x.length===0)return d;let s=0;for(const y of x)s+=y;return J(s/x.length)},
MIN:a=>q(a,0),
MAX:a=>q(a,1),
COUNT:a=>{let s=0;for(const x of a){const r=j(x);if(r!==null){for(const t of H(r))if(typeof t=='number')s++;continue}const t=V(x);if(typeof t=='number')s++;else if(typeof t=='boolean'||(typeof t=='string'&&!Q(N(t))))s++}return s},
IF:a=>{if(a.length<2||a.length>3)return v;const c=B(V(a[0]));if(Q(c))return c;return c?V(a[1]):a.length===3?V(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return v;const x=V(a[0]);if(Q(x))return x;if(x===null)return k;const r=j(a[1]);if(r===null)return v;const c=W(N(V(a[2])));if(Q(c))return c;const t=a.length===4?B(V(a[3])):true;if(Q(t))return t;if(c<1)return v;if(c>r[2]-r[0]+1)return f;const s=i(x,H([r[0],r[1],r[0],r[3]]),t?1:0);if(s<0)return k;return g(r[0]+c-1,r[1]+s)},
INDEX:a=>{if(a.length<2||a.length>3)return v;const r=j(a[0]);if(r===null)return v;let s=W(N(V(a[1])));if(Q(s))return s;let c=1;if(a.length===3){c=W(N(V(a[2])));if(Q(c))return c}else if(r[1]===r[3]&&r[2]>r[0]){c=s;s=1}if(s<1||c<1)return v;if(s>r[3]-r[1]+1||c>r[2]-r[0]+1)return f;return g(r[0]+c-1,r[1]+s-1)},
MATCH:a=>{if(a.length<2||a.length>3)return v;const x=V(a[0]);if(Q(x))return x;if(x===null)return k;const r=j(a[1]);if(r===null)return v;let t=1;if(a.length===3){t=W(N(V(a[2])));if(Q(t))return t;t=Math.sign(t)}if(r[1]!==r[3]&&r[0]!==r[2])return k;const s=i(x,H(r),t);return s<0?k:s+1},
CONCAT:a=>{let s='';for(const x of a){const r=j(x),u=r!==null?H(r):[V(x)];for(const t of u){const c=T(t);if(Q(c))return c;s+=c}}return s},
LEFT:a=>y(a,true),
RIGHT:a=>y(a,false),
LEN:a=>{if(a.length!==1)return v;const t=T(V(a[0]));return Q(t)?t:t.length},
DATE:a=>{if(a.length!==3)return v;const p=[];for(const x of a){const s=W(N(V(x)));if(Q(s))return s;p.push(s)}if(p[0]<1900||p[0]>9999)return w;const s=D(p[0],p[1],p[2]);if(s<61||s>2958465)return w;return s},
YEAR:a=>p(a,0),
MONTH:a=>p(a,1),
DAY:a=>p(a,2)};
function V(u){
const a=u[0];
if(a=='l')return u[1];
if(a=='r')return g(u[1],u[2]);
if(a=='g')return v;
if(a=='n')return n;
if(a=='u'){const x=V(u[2]);if(u[1]=='+')return x;const s=N(x);return Q(s)?s:s===0?0:-s}
if(a=='p'){const s=N(V(u[1]));return Q(s)?s:s/100}
if(a=='f'){const F=X[u[1]];return F?F(u[2]):n}
const o=u[1],x=V(u[2]),y=V(u[3]);
if(o=='&'){const s=T(x);if(Q(s))return s;const t=T(y);return Q(t)?t:s+t}
if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){if(Q(x))return x;if(Q(y))return y;const s=Z(x,y);return o=='='?s===0:o=='<>'?s!==0:o=='<'?s<0:o=='>'?s>0:o=='<='?s<=0:s>=0}
const s=N(x);if(Q(s))return s;const t=N(y);if(Q(t))return t;
if(o==='/')return t===0?d:J(s/t);
if(o==='^'){if(s===0)return t===0?w:t<0?d:0;const p=Math.pow(s,t);return p!==p?w:J(p)}
return J(o=='+'?s+t:o=='-'?s-t:s*t)}
const h=x=>Q(x)?x[0]:typeof x=='boolean'?(x?'TRUE':'FALSE'):typeof x=='string'?JSON.stringify(x):String(x||0);
return L.map(y=>y.k+'\t'+h(g(y.c,y.r))+'\n').join('')};
for(const id of readdirSync(I).sort()){const o=I+'/'+id,p=O+'/'+id;mkdirSync(p,{recursive:true});writeFileSync(p+'/values.txt',U(readFileSync(o+'/workbook.txt','utf8')))}
