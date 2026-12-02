import fs from 'node:fs';
import path from 'node:path';
const input=process.env.MAKEFUN_INPUT_DIR||'/input',output=process.env.MAKEFUN_OUTPUT_DIR||'/output';
function solve(text) {
  const [[w,h],...clues]=text.trim().split(/\r?\n/).map(s=>s.trim().split(/\s+/).map(Number));
  const lines=clues.map((clue,k)=>{
    const row=k<h,n=row?w:h,cells=Array.from({length:n},(_,i)=>row?k*w+i:i*w+k-h);
    const pattern=[1];
    for(const run of clue)if(run){for(let v=0;v<run;v++)pattern.push(2);pattern.push(1)}
    return {cells,pattern};
  });
  // Each bit is a possible colour. Traverse an acyclic line automaton; memoise suffix
  // counts and accumulate support for each cell on every complete path, not one witness.
  function filter(grid,k) {
    const {cells,pattern}=lines[k],n=cells.length,m=pattern.length;
    const support=new Uint8Array(n),memo=new Int32Array(n*m).fill(-1);
    function dp(i,j){
      if(i===n)return +(j>=m-2);
      let a=i*m+j;if(memo[a]>=0)return memo[a];
      let sum=0,available=grid[cells[i]];
      if(pattern[j]===1&&(available&1)){let c=dp(i+1,j);if(c){support[i]|=1;sum=c}}
      if(j+1<m&&(available&pattern[j+1])){let c=dp(i+1,j+1);if(c){support[i]|=pattern[j+1];sum+=c}}
      return memo[a]=Math.min(100000000,sum);
    }
    return [dp(0,0),support];
  }
  function search(grid,dirty,counts) {
    for(const k of dirty){
      dirty.delete(k);
      const [count,supported]=filter(grid,k),{cells}=lines[k];
      if(!count)return null;
      counts[k]=count;
      for(let i=0;i<cells.length;i++)if(grid[cells[i]]!==supported[i]){
        grid[cells[i]]=supported[i];dirty.add(k<h?h+i:i);
      }
    }
    let pivot=-1,smallest=Infinity;
    for(let k=0;k<lines.length;k++)if(counts[k]>1&&counts[k]<smallest){
      let cell=lines[k].cells.find(x=>grid[x]===3);
      if(cell!==undefined){smallest=counts[k];pivot=cell}
    }
    if(pivot===-1)return grid;
    for(let colour of [2,1]){
      const next=grid.slice();next[pivot]=colour;
      const answer=search(next,new Set([Math.floor(pivot/w),h+pivot%w]),counts.slice());
      if(answer)return answer;
    }
    return null;
  }
  const out=search(new Uint8Array(w*h).fill(3),new Set(lines.keys()),new Array(lines.length));
  if(!out)throw Error('unsatisfiable');
  return Array.from({length:h},(_,i)=>Array.from(out.slice(i*w,i*w+w),v=>v===2?'#':'.').join('')).join('\n');
}
for(const id of fs.readdirSync(input).sort()){
  const dir=path.join(output,id);fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'solution.txt'),solve(fs.readFileSync(path.join(input,id,'puzzle.txt'),'utf8')));
}
