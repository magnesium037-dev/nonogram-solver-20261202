import f from'fs';
let env=process.env,I=env.MAKEFUN_INPUT_DIR||'/input',O=env.MAKEFUN_OUTPUT_DIR||'/output';
for(let id of f.readdirSync(I)){
let [[w,h],...C]=(''+f.readFileSync(I+'/'+id+'/puzzle.txt')).trim().split('\n').map(s=>s.split(' ').map(Number)),N=w*h,A=Array.from({length:N},()=>[.5,.5]),L=C.map((q,k)=>{
 let s=[...'0'+q.map(n=>'1'.repeat(n)+'0').join('')].map(Number),ix=Array.from({length:k<h?w:h},(_,i)=>k<h?k*w+i:i*w+k-h),m=s.length,W=0n,B=0n;
 s.forEach((b,i)=>b?B|=1n<<BigInt(i):W|=1n<<BigInt(i));let E=1n<<BigInt(m-1);
 return {s,ix,m,W,B,E:E|E>>1n,F:new Float64Array(m*ix.length),v:new Float64Array(m)}});
let pref,answer,work,heat,lim,kind,spent=0;
function bp({s,m,ix,F,v},d){
v.fill(0);v[0]=1;
for(let t=0;t<ix.length;t++){let q=A[ix[t]][1-d];
for(let j=m;j--;){let a=(j?v[j-1]:0)+(s[j]?0:v[j]);F[t*m+j]=a;v[j]=a*(s[j]?q:1-q)}}
v.fill(0);v[m-1]=1;
for(let t=ix.length;t--;){let q=A[ix[t]][1-d],a=0,b=0;
for(let j=0;j<m;j++){let z=(j+1<m?v[j+1]:0)+(s[j]?0:v[j]),r=z*F[t*m+j];if(s[j])b+=r;else a+=r;v[j]=z*(s[j]?q:1-q)}
A[ix[t]][d]=Math.min(.9999999,Math.max(1e-7,.30*A[ix[t]][d]+.70*b/(a+b)))}
}
function search(g,Q){
if(++work>lim)return;
for(let k of Q){Q.delete(k);let {ix,W,B,E}=L[k],s=1n,a=[];
for(let i of ix){let v=g[i],t=s<<1n;a.push(s);s=(v&1?(s|t)&W:0n)|(v&2?t&B:0n)}
let b=s&E;if(!b){heat[k]++;return}
for(let j=ix.length;j--;){let i=ix[j],v=g[i],e=v&1?b&W:0n,z=v&2?(b&B)>>1n:0n;e|=e>>1n;s=a[j];let t=(s&e?1:0)|(s&z?2:0);if(v!==t){g[i]=t;Q.add(k<h?h+i%w:i/w|0)}b=s&(e|z)}}
let pivot=-1,best=1e20;
for(let k=0;k<L.length;k++){let cells=L[k].ix,u=0,x=-1;for(let i of cells)if(g[i]===3){u++;if(x<0||kind&&Math.abs(pref[i]-.5)>Math.abs(pref[x]-.5))x=i}
if(x>=0&&u<best){pivot=x;best=u}}
if(pivot<0)return g;
for(let b of (kind&&pref[pivot]<.5?[1,2]:[2,1])){let t=g.slice();t[pivot]=b;let r=search(t,new Set([pivot/w|0,h+pivot%w]));if(r)return r;if(work>lim)return}
}
for(let t=0;t<81&&!answer;t++){
L.forEach((l,k)=>bp(l,+(k>=h)));if(t!==19&&t!==39&&t!==60&&t!==80)continue;
pref=A.map(([a,b])=>a*b/(a*b+(1-a)*(1-b)));
for(let trial=0;trial<5&&!answer;trial++){
let e=[1e-6,1e-10,1e-13,1e-9,0][trial];if(!e&&N>800)continue;
heat=Array(w+h).fill(0);let g=Uint8Array.from(pref,p=>p<e?1:p>1-e?2:3);kind=trial%2;
for(let p=0;p<2&&!answer;p++){work=0;lim=N<800?1500:550;answer=search(g.slice(),new Set(L.keys()));spent+=work;if(!work||spent>11500)break;
for(let i=0;i<N;i++)if(heat[i/w|0]&&heat[h+i%w])g[i]=3;
}
if(spent>11500)break
}
if(spent>11500)break
}
const path=O+'/'+id;f.mkdirSync(path,{recursive:true});f.writeFileSync(path+'/solution.txt',L.slice(0,h).map(({ix})=>ix.map(i=>(answer?answer[i]===2:pref[i]>.5)?'#':'.').join('')).join('\n'))
}