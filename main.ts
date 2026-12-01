import fs from'node:fs';
const J={v:'#VALUE!',d:'#DIV/0!',a:'#N/A',f:'#REF!',u:'#NUM!',n:'#NAME?',c:'#CIRC!'},E=k=>({e:J[k]}),
X=v=>v&&v.e,K=x=>isFinite(x)?x:E('u'),Y=s=>[s.charCodeAt()-64,+s.slice(1)],Q=v=>({number:0,string:1,boolean:2})[typeof v],EP=Date.UTC(1899,11,30),w=a=>{let v=N(ev(a));return X(v)?v:Math.trunc(v)},y=A=>T(ev(A[0]));
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:
X(v)?v:typeof v=='boolean'?+v:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:E('v');
const T=v=>typeof v=='string'?v:v===null?'':X(v)?v:
typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:X(v)?v:
v==null?false:typeof v=='number'?!!v:({TRUE:true,FALSE:false}[v.toUpperCase()]??E('v'));
const O=(a,b)=>{a??=[0,'',false][Q(b)];b??=[0,'',false][Q(a)];let r=Q(a)-Q(b);
if(r)return r<0?-1:1;if(Q(a)==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const L=(v,A,t)=>{let f=-1;for(let k=0;k<A.length;k++){let x=A[k];if(x===null||X(x)||Q(x)!==Q(v))continue;let o=O(x,v);
if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tok(s){s=s.trim();let o=[],m;TR.lastIndex=0;
for(let i=0;i<s.length;){if(!(m=TR.exec(s)))throw 0;i=TR.lastIndex;let k=m[1]?0:m[2]?1:m[3]?2:m[4]?3:4,v=m[k+1];o.push([k,k==0?+v:k==1?v.slice(1,-1).replaceAll('""','"'):k==2?v.replaceAll('$',''):k==3?v.toUpperCase():v])}return o}
function parse(s){let z=tok(s),i=0;
let iso=o=>z[i]?.[0]==4&&z[i][1]==o;
let bin=(n,a)=>()=>{let x=n();while(z[i]?.[0]==4&&a.includes(z[i][1])){let o=z[i++][1];
x=['b',o,x,n()]}return x};
let pr=()=>{let t=z[i++];
if(t[0]<2)return t[1];
if(t[0]==2){let p=t[1].split(':'),a=Y(p[0]),b=p[1]&&Y(p[1])||a;
return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(t[0]==3){if(iso('(')){i++;let A=[];while(!iso(')')){A.push(cm());if(!iso(','))break;i++}i++;return['f',t[1],A]}
return t[1]=='TRUE'?true:t[1]=='FALSE'?false:['w',t[1]]}
if(t[0]==4){let e=cm();i++;return e}throw 0};
let un=()=>iso('-')||iso('+')?['u',z[i++][1],un()]:pr();
let pc=()=>{let a=un();while(iso('%'))i++,a=['p',a];return a};
let pw=bin(pc,'^'),pd=bin(pw,'*/'),sm=bin(pd,'+-'),cc=bin(sm,'&'),cm=bin(cc,'=<><=>=');
let e=cm();return i<z.length?['w','']:e}
let at=[],ci=new Set(),m;
function V(c,r){let x=at[r*32+c];return!x?null:
!x.f?x.v:ci.has(x)?E('c'):x.v??(x.v=ev(x.a)??0)}
const H=n=>Array.isArray(n)&&n[0]=='g'?n.slice(1):null;
function C(q){let o=[];
for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o}
function Z(A,k){if(A.length!=1)return E('v');let n=w(A[0]);if(X(n))return n;
if(n<61||n>2958465)return E('u');let t=new Date(EP+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
function G(A,l){if(A.length<1||A.length>2)return E('v');let t=y(A);if(X(t))return t;
let n=A.length==2?w(A[1]):1;if(X(n))return n;if(n<0)return E('v');return l?t.slice(0,n):n==0?'':t.slice(-n)}
const ag=(A,k)=>{let x=[];for(let a of A){let q=H(a);if(q){for(let v of C(q)){if(X(v))return v;if(typeof v=='number')x.push(v)}}else{let v=N(ev(a));if(X(v))return v;x.push(v)}}if(!x.length)return k==1?E('d'):0;
let s=k<2?0:x[0];for(let v of x)s=k<2?s+v:k==2?v<s?v:s:v>s?v:s;return k==1?K(s/x.length):k==0?K(s):s};
const F={
SUM:A=>ag(A,0),AVERAGE:A=>ag(A,1),MIN:A=>ag(A,2),MAX:A=>ag(A,3),
COUNT:A=>{let n=0;for(let a of A){let q=H(a);if(q){for(let v of C(q))if(typeof v=='number')n++;continue}
let v=ev(a);if(v!==null&&!X(N(v)))n++}return n},
IF:A=>{if(A.length<2||A.length>3)return E('v');let c=B(ev(A[0]));if(X(c))return c;
return c?ev(A[1]):A.length==3?ev(A[2]):false},
VLOOKUP:A=>{if(A.length<3||A.length>4)return E('v');let v=ev(A[0]);if(X(v))return v;if(v===null)return E('a');
let q=H(A[1]);if(!q)return E('v');let c=w(A[2]);if(X(c))return c;let p=A.length==4?B(ev(A[3])):true;if(X(p))return p;if(c<1)return E('v');if(c>q[2]-q[0]+1)return E('f');let k=L(v,C([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E('a'):V(q[0]+c-1,q[1]+k)},
INDEX:A=>{if(A.length<2||A.length>3)return E('v');let q=H(A[0]);if(!q)return E('v');
let r=w(A[1]),c=1;if(X(r))return r;if(A.length==3){c=w(A[2]);if(X(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E('v');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('f');return V(q[0]+c-1,q[1]+r-1)},
MATCH:A=>{if(A.length<2||A.length>3)return E('v');let v=ev(A[0]);if(X(v))return v;if(v===null)return E('a');
let q=H(A[1]);if(!q)return E('v');let t=1;if(A.length==3){t=w(A[2]);if(X(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return E('a');let k=L(v,C(q),t);return k<0?E('a'):k+1},
CONCAT:A=>{let s='';
for(let a of A){let q=H(a);for(let v of q?C(q):[ev(a)]){let t=T(v);if(X(t))return t;s+=t}}return s},
LEFT:A=>G(A,1),
RIGHT:A=>G(A,0),
LEN:A=>{if(A.length!=1)return E('v');let t=y(A);return X(t)?t:t.length},
DATE:A=>{if(A.length!=3)return E('v');let p=A.map(w);for(let x of p)if(X(x))return x;if(p[0]<1900||p[0]>9999)return E('u');
let s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s<61||s>2958465?E('u'):s},
YEAR:A=>Z(A,0),MONTH:A=>Z(A,1),DAY:A=>Z(A,2)};
function ev(n){if(!Array.isArray(n))return n;let k=n[0];
if(k=='g'||k=='w')return k=='w'?E('n'):n[1]==n[3]&&n[2]==n[4]?V(n[1],n[2]):E('v');
if(k=='u'||k=='p'){let v=ev(n[k=='p'?1:2]);if(k=='u'&&n[1]=='+')return v;
let x=N(v);return X(x)?x:k=='p'?x/100:-x||0}
if(k=='f')return typeof F[n[1]]=='function'?F[n[1]](n[2]):E('n');
let o=n[1];
if(o=='&'){let s=T(ev(n[2]));if(X(s))return s;let t=T(ev(n[3]));return X(t)?t:s+t}
let a=ev(n[2]);
if('<=>'.includes(o[0])){if(X(a))return a;let b=ev(n[3]);if(X(b))return b;let d=O(a,b);
return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
let x=N(a);if(X(x))return x;let y=N(ev(n[3]));if(X(y))return y;
if(o=='^'){if(x==0&&y==0)return E('u');if(x==0&&y<0)return E('d');let p=Math.pow(x,y);return isNaN(p)?E('u'):K(p)}
return o=='/'?y==0?E('d'):K(x/y):K(o=='+'?x+y:o=='-'?x-y:x*y)}
function dp(n,s){if(!Array.isArray(n))return;if(n[0]=='g'){let q=H(n);for(let g of at)if(g&&g.f&&g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])s.add(g);return}
for(let a of n)if(Array.isArray(a))dp(a,s)}
function runWB(t){at=[];ci=new Set();let fs=[];
for(let l of t.split('\n')){if(!l)continue;let[r,s]=l.split('\t'),c=r.charCodeAt()-64,y=+r.slice(1),f=s[0]=='=',x={f,c,r:y,ref:r};
if(f){x.a=parse(s.slice(1));fs.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s==+s&&s?+s:s;
at[y*32+c]=x}
for(let x of fs){let s=new Set();dp(x.a,s);x.d=s}
for(let x of fs){let sn=new Set(),st=[...x.d];while(st.length){let y=st.pop();if(y===x){ci.add(x);break}if(sn.has(y))continue;sn.add(y);st.push(...y.d)}}
let o='';
for(let x of fs){let v=V(x.c,x.r);o+=x.ref+'\t'+(X(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':JSON.stringify(v))+'\n'}return o}
let i=process.env.MAKEFUN_INPUT_DIR??'/input',
o=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(let d of fs.readdirSync(i)){fs.mkdirSync(o+'/'+d,{recursive:true});
fs.writeFileSync(o+'/'+d+'/values.txt',runWB(fs.readFileSync(i+'/'+d+'/workbook.txt','utf8')))}
