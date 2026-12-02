import*as f from'node:fs';
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,M=Math,
[D,V,R,N,A,U,C]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e})),
isE=v=>v?.e,fin=x=>isFinite(x)?x:U,cc=s=>s.charCodeAt(0)-64,
TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g,
tk=s=>[...s.matchAll(TR)].map(m=>m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replace(/\$/g,'')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]]),
LV=['=<><><=>=','&','+-','*/','^',''],
ps=s=>{let t=tk(s),i=0,S=v=>t[i]?.[0]==4&&t[i][1]==v,X=v=>{if(!S(v))throw 0;i++},
pr=()=>{let x=t[i++];if(!x)throw 0;if(x[0]<2)return[1,x[1]];if(x[0]==2){let[a,b]=x[1].split(':');if(!b)return[2,cc(a),+a.slice(1)];let c1=cc(a),r1=+a.slice(1),c2=cc(b),r2=+b.slice(1);return[3,M.min(c1,c2),M.min(r1,r2),M.max(c1,c2),M.max(r1,r2)]}if(x[0]==3){if(S('(')){i++;let a=[];if(!S(')'))do{a.push(ex(0))}while(S(',')&&i++);X(')');return[4,x[1],a]}if(x[1]=='TRUE'||x[1]=='FALSE')return[1,x[1]=='TRUE'];return[5,x[1]]}if(x[1]=='('){let z=ex(0);X(')');return z}throw 0},
un=()=>S('-')||S('+')?[6,t[i++][1],un()]:pr(),
pc=()=>{let a=un();while(S('%')){i++;a=[7,a]}return a},
ex=l=>{let a=l>4?pc():ex(l+1);while(LV[l].includes(t[i]?.[0]==4&&t[i][1])){let q=t[i++][1];a=[0,q,a,ex(l+1)]}return a},
y=ex(0);if(t[i])throw 0;return y},
co=c=>c[0]=="'"?c.slice(1):{TRUE:true,FALSE:false}[c]??(/^-?\d+(\.\d+)?$/.test(c)?+c:c),
sh=t=>{let at=new Map;for(let m of t.matchAll(/([A-Z])(\d+)\t(.*)/g)){let c=cc(m[1]),r=+m[2],g=m[3],f=g[0]=='=';at.set(r*32+c,{c,r,ref:m[1]+m[2],f,a:f?ps(g.slice(1)):null,v:f?void 0:co(g)})}
let fs=[...at.values()].filter(x=>x.f),
nm=(t,o)=>{if(t[0]==2){let g=at.get(t[2]*32+t[1]);if(g&&g.f)o.push(g)}else if(t[0]==3){for(let g of fs)if(!(g.c<t[1]||g.c>t[3]||g.r<t[2]||g.r>t[4]))o.push(g)}else if(t[0]==0){nm(t[2],o);nm(t[3],o)}else if(t[0]==6)nm(t[2],o);else if(t[0]==7)nm(t[1],o);else if(t[0]==4)for(let a of t[2])nm(a,o)};
for(let f of fs){let o=[];nm(f.a,o);f.d=o}
let ci=new Set;
for(let f of fs){let s=new Set,q=[f];while(q.length){let v=q.pop();for(let w of v.d)if(w===f){ci.add(f);q=[];break}else if(!s.has(w)){s.add(w);q.push(w)}}}
let cv=(c,r)=>{let x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return C;if(x.v==null)x.v=rs(ev(x.a));return x.v},
rs=v=>v==null?0:v,
NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
tN=v=>{if(v===+v)return v;if(v==null)return 0;if(isE(v))return v;if(v===true||v===false)return v?1:0;let m=NR.exec(v);return m?m[2]?+m[1]/100:+m[1]:V},
tT=v=>typeof v=='string'?v:v==null?'':isE(v)?v:v===true||v===false?v?'TRUE':'FALSE':v?''+ +v.toPrecision(15):'0',
tB=v=>{if(v===true||v===false||isE(v))return v;if(v==null)return false;if(v===+v)return v!=0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??V},
rk=v=>v===+v?0:v==''+v?1:2,
od=(a,b)=>{a=a??(b===+b?0:b==''+b?'':false);b=b??(a===+a?0:a==''+a?'':false);let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:+(a>b)},
rc=n=>n[0]==3?n.slice(1):n[0]==2?[n[1],n[2],n[1],n[2]]:0,
cs=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o},
ns=a=>{let o=[];for(let x of a){let q=rc(x);if(q){for(let v of cs(q)){if(isE(v))return v;if(v===+v)o.push(v)}}else{let v=tN(ev(x));if(isE(v))return v;o.push(v)}}return o},
lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||v==null||isE(x)||isE(v)||rk(x)!=rk(v))continue;let o=od(x,v);if(t==0){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f},
gN=a=>{let v=tN(ev(a));return isE(v)?v:M.trunc(v)},G=(f,l,h)=>a=>a.length>=l&&a.length<=h?f(a):V,ag=f=>a=>{let x=ns(a);return isE(x)?x:f(x)},YM=k=>G(a=>pt(a,k),1,1),
sd=(a,l)=>{let t=tT(ev(a[0]));if(isE(t))return t;let n=a.length==2?gN(a[1]):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n?t.slice(-n):''},
pt=(a,k)=>{let n=gN(a[0]);if(isE(n))return n;if(n<61||n>2958465)return U;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},
FN={SUM:ag(x=>fin(x.reduce((s,v)=>s+v,0))),AVERAGE:ag(x=>x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):D),MIN:ag(x=>x.length?M.min(...x):0),MAX:ag(x=>x.length?M.max(...x):0),COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of cs(q))if(v===+v)n++}else{let v=ev(x);if(v===+v)n++;else n+=v===true||v===false||v==''+v&&!isE(tN(v))}}return n},IF:G(a=>{let c=tB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},2,3),VLOOKUP:G(a=>{let v=ev(a[0]);if(isE(v))return v;if(v==null)return A;let q=rc(a[1]);if(!q)return V;let c=gN(a[2]);if(isE(c))return c;let p=a.length==4?tB(ev(a[3])):true;if(isE(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;let k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:cv(q[0]+c-1,q[1]+k)},3,4),INDEX:G(a=>{let q=rc(a[0]);if(!q)return V;let r=gN(a[1]);if(isE(r))return r;let c=1;if(a.length==3){c=gN(a[2]);if(isE(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return cv(q[0]+c-1,q[1]+r-1)},2,3),MATCH:G(a=>{let v=ev(a[0]);if(isE(v))return v;if(v==null)return A;let q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=gN(a[2]);if(isE(t))return t;t=M.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A;let k=lk(v,cs(q),t);return k<0?A:k+1},2,3),CONCAT:a=>{let s='';for(let x of a){let q=rc(x);for(let v of q?cs(q):[ev(x)]){let t=tT(v);if(isE(t))return t;s+=t}}return s},LEFT:G(a=>sd(a,1),1,2),RIGHT:G(a=>sd(a,0),1,2),LEN:G(a=>{let t=tT(ev(a[0]));return isE(t)?t:t.length},1,1),DATE:G(a=>{let p=a.map(gN);for(let v of p)if(isE(v))return v;let[y,m,d]=p;if(y<1900||y>9999)return U;let s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:U},3,3),YEAR:YM(0),MONTH:YM(1),DAY:YM(2)},
ev=n=>{switch(n[0]){case 1:return n[1];case 2:return cv(n[1],n[2]);case 3:return V;case 5:return N;case 6:{let v=ev(n[2]);if(n[1]=='+')return v;let x=tN(v);return isE(x)?x:x?-x:0}case 7:{let x=tN(ev(n[1]));return isE(x)?x:x/100}case 4:return(FN[n[1]]||(_=>N))(n[2]);default:{let a=ev(n[2]),b=ev(n[3]),o=n[1];if(o=='&'){let s=tT(a);if(isE(s))return s;let t=tT(b);return isE(t)?t:s+t}if('=<>'.includes(o[0])){if(isE(a))return a;if(isE(b))return b;let d=od(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}let x=tN(a);if(isE(x))return x;let y=tN(b);if(isE(y))return y;if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);if(o=='/')return y?fin(x/y):D;if(!x)return y<0?D:y?0:U;return fin(M.pow(x,y))}}};
return{v:cv,f:fs}},
fm=v=>isE(v)?v.e:v===true||v===false?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':''+(v||0);
for(let id of f.readdirSync(I).sort()){let s=sh(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')),o=s.f.map(x=>x.ref+'\t'+fm(s.v(x.c,x.r))+'\n').join('');f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',o)}
