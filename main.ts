const f=require('fs'),D=s=>process.env['MAKEFUN_'+s.toUpperCase()+'_DIR']||'/'+s,I=D('input')
for(let id of f.readdirSync(I)){
let [[w,h],...c]=(''+f.readFileSync(I+'/'+id+'/puzzle.txt')).trim().split('\n').map(s=>s.split(' ').map(Number)),p=Array(w*h).fill(.5),q=p.slice(),L=c.map((v,k)=>[[...'0'+v.map(x=>'1'.repeat(x)+'0').join('')].map(Number),p.slice(0,k<h?w:h).map((_,i)=>k<h?k*w+i:i*w+k-h)]),B,G,T,small=h<31,A=[],cache={},seed=41,R=()=>((seed=seed*16807%2147483647)/2147483647),d=.3
function F(k,P,put,soft){let [s,l]=L[k],m=s.length,a=[],z
for(let r of [0,1]){let v=[1],lo=0,hi=0;for(let i of l){let t=soft&&A[i]||P[i],g=[],e=[0,0],u=r?a.pop():[];let stop=lo,j=Math.min(m-1,hi+1);lo=m;hi=-1;for(;j>=stop;j--){let b=s[j],x=(v[j-1]||0)+(b?0:v[j]||0);g[j]=x;if(v[j]=x*(b?t:1-t)){lo=j;if(hi<0)hi=j}if(r)e[b]+=x*(u[m-1-j]||0)}if(r)put(i,e);else a.push(g)}z=v[m-2]||v[m-1];l.reverse();s.reverse()}return z}
function H(g,Q){if(++T>(small?1050:360))return
for(let k of Q){Q.delete(k);let key=[k,L[k][1].map(i=>g[i])],z=cache[key];
if(!z){z=[];if(!F(k,g,(i,[a,b])=>{if(g[i]==.5&&(!a||!b))z.push(b?i+1:~i)}))z=0;cache[key]=z}if(!z)return;
for(let j of z){let i=Math.abs(j)-1;g[i]=+(j>0);Q.add(k<h?h+i%w:i/w|0)}}
let x=g.indexOf(.5);
if(x<0)return g
for(let b of (small||B[x]>.5?[1,0]:[0,1])){let t=g.slice();t[x]=b;let r=H(t,new Set([~~(x/w),x%w+h]));if(r)return r;}}
for(let t=0;t<550&&!G;t++){
if(t&&t%50===0){d=.05+.55*R();A=B.map(v=>Math.min(v,1-v)<.09&&R()<.045?v>.5?.999999:1e-6:0);p=[...q.fill(.5)]}
L.map((_,k)=>{let a=k<h?p:q,b=k<h?q:p;F(k,a,(i,[v,u])=>b[i]=d*b[i]+1e-7+(1-d-2e-7)*u/(v+u),1)})
if(t%25===22){B=p.map((a,i)=>a/(a+(1-a)*(1/q[i]-1)));
for(let e of [1e-5,1e-10,small?0:1e-13]){T=0;G=H(B.map(v=>v<e?0:v>1-e?1:.5),new Set(L.keys()));if(G)break}}}
let o=D('output')+'/'+id;f.mkdirSync(o,{recursive:true});f.writeFileSync(o+'/solution.txt',(G||B).map((v,i)=>(i&&i%w==0?'\n':'')+(v>.5?'#':'.')).join(''))
}