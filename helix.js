// DNA helix (same drawing as the team site)
(() => { const cvs=[...document.querySelectorAll("canvas.dna")]; const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches; const t0=performance.now();
  function draw(cv,t){ const r=cv.getBoundingClientRect(), dpr=Math.min(2,devicePixelRatio||1); if(!r.width) return; if(cv.width!==Math.round(r.width*dpr)){cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);}
    const g=cv.getContext("2d"); g.setTransform(dpr,0,0,dpr,0,0); g.clearRect(0,0,r.width,r.height); const cs=getComputedStyle(cv); const A=cs.getPropertyValue("--helix-a").trim(),B=cs.getPropertyValue("--helix-b").trim(),R=cs.getPropertyValue("--helix-rung").trim();
    const W=r.width,H=r.height,narrow=W<640; const x0=narrow?-40:W*parseFloat(cv.dataset.x0||".5"), cy=narrow?Math.min(H*.17,95):H*.5, amp=narrow?38:Math.min(H*.3,90), k=Math.PI*2/(narrow?210:280), tilt=narrow?0:-.1; const pts=[];
    for(let x=x0;x<=W+40;x+=4){const ph=k*x+t; pts.push({x,y1:cy+tilt*(x-x0)+amp*Math.sin(ph),y2:cy+tilt*(x-x0)+amp*Math.sin(ph+Math.PI),z1:Math.cos(ph),z2:-Math.cos(ph)});}
    for(let i=0;i<pts.length;i+=6){const p=pts[i]; g.strokeStyle=R; g.globalAlpha=.5*(.4+.6*Math.abs(Math.sin(k*p.x+t))); g.lineWidth=2; g.beginPath(); g.moveTo(p.x,p.y1); g.lineTo(p.x,p.y2); g.stroke();}
    for(const pass of [0,1]) for(const [key,zk,col] of [["y1","z1",A],["y2","z2",B]]) for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],front=b[zk]>0; if((pass===1)!==front) continue; g.strokeStyle=col; g.globalAlpha=front?1:.35; g.lineWidth=front?5:3.5; g.lineCap="round"; g.beginPath(); g.moveTo(a.x,a[key]); g.lineTo(b.x,b[key]); g.stroke();}
    for(let i=0;i<pts.length;i+=6){const p=pts[i]; for(const [y,z,c] of [[p.y1,p.z1,A],[p.y2,p.z2,B]]){ if(z<=.2) continue; g.globalAlpha=1; g.fillStyle=c; g.beginPath(); g.arc(p.x,y,3+2*z,0,Math.PI*2); g.fill(); }} g.globalAlpha=1; }
  function loop(n){ cvs.forEach(c=>draw(c,(n-t0)/1600)); if(!reduce) requestAnimationFrame(loop); } requestAnimationFrame(loop); addEventListener("resize",()=>cvs.forEach(c=>draw(c,0)));
})();
