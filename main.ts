const f=require('fs'),D=s=>process.env['MAKEFUN_'+s.toUpperCase()+'_DIR']||'/'+s,I=D('input')
for(let id of f.readdirSync(I)){
let [[w,h],...c]=(''+f.readFileSync(I+'/'+id+'/puzzle.txt')).trim().split('\n').map(s=>s.split(' ').map(Number)),p=Array(w*h).fill(.5),q=p.slice(),L=c.map((v,k)=>[[...'0'+v.map(x=>'1'.repeat(x)+'0').join('')].map(Number),Array.from({length:k<h?w:h},(_,i)=>k<h?k*w+i:i*w+k-h)]),B,G,T
for(let a of L){let W=0n;a[0].forEach((x,j)=>{if(!x)W|=1n<<BigInt(j)});a.push(W,3n<<BigInt(a[0].length-2))}
function F(k,P,put){let [s,l]=L[k],m=s.length,a=[]
for(let r of [0,1]){let v=[1];for(let i of l){let t=P[i],g=[],e=[0,0],u=r?a.pop():[];for(let j=m;j--;){let b=s[j],x=(v[j-1]||0)+(b?0:v[j]||0);g[j]=x;v[j]=x*(b?t:1-t);if(r)e[b]+=x*u[m-1-j]}if(r)put(i,e);else a.push(g)}l.reverse();s.reverse()}}
function H(g,Q){if(++T>400)return
for(let k of Q){Q.delete(k);let [,l,W,E]=L[k],b=1n,a=[];
for(let i of l){a.push(b);let v=g[i],t=b<<1n;b=(v?t&~W:0n)|(v!==1?(b|t)&W:0n)}
b&=E;if(!b)return;
for(let j=l.length;j--;){let i=l[j],s=a[j],v=g[i],e=v!==1?b&W:0n,z=v?(b&~W)>>1n:0n;e|=e>>1n;b=s&(e|z);if(v===.5&&(!(s&e)||!(s&z))){g[i]=+!!(s&z);Q.add(k<h?h+i%w:i/w|0)}}}
let m=1e9,x=-1;for(let [s,l] of L){let u=l.filter(i=>g[i]==.5);if(u.length&&u.length<m){m=u.length;x=u[0]}}
if(x<0)return g
for(let b of [1,0]){let t=g.slice();t[x]=b;let r=H(t,new Set([x/w|0,h+x%w]));if(r)return r;if(T>400)return}}
for(let t=0;t<74&&!G;t++){
L.forEach((_,k)=>{let a=k<h?p:q,b=k<h?q:p;F(k,a,(i,[v,u])=>b[i]=Math.max(1e-7,Math.min(.9999999,.3*b[i]+.7*u/(u+v))))})
B=p.map((a,i)=>a*q[i]/(a*q[i]+(1-a)*(1-q[i])))
if(t%20==13)for(let e of [1e-6,1e-11,1e-13]){T=0;G=H(B.map(v=>v<e?0:v>1-e?1:.5),new Set(L.keys()));if(G)break}}
let o=D('output')+'/'+id;f.mkdirSync(o,{recursive:true});f.writeFileSync(o+'/solution.txt',L.slice(0,h).map(([,l])=>l.map(i=>(G||B)[i]>.5?'#':'.').join('')).join('\n'))
}