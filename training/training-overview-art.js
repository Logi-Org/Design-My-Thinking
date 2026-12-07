// Design My Thinking training illustrations
(function(){
  const INK='#2b241f', PINK='#ee9db4', YELLOW='#f4d452', BLUE='#9ecfda', GREEN='#bfd5ae', PAPER='rgba(255,250,240,.82)';

  function rng(seed){let s=seed>>>0;return()=>{s=(1664525*s+1013904223)>>>0;return s/4294967296;};}
  function setup(host,w,h,label){host.innerHTML='';host.style.background='none';const c=document.createElement('canvas');c.className='approach-art-canvas tiered-art-canvas';c.width=w;c.height=h;c.setAttribute('role','img');c.setAttribute('aria-label',label);host.appendChild(c);return c.getContext('2d');}
  function line(ctx,pts,r,width=3,passes=2,jitter=2){ctx.save();ctx.strokeStyle=INK;ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=width;for(let p=0;p<passes;p++){ctx.beginPath();pts.forEach(([x,y],i)=>{const xx=x+(r()-.5)*jitter*2,yy=y+(r()-.5)*jitter*2;i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);});ctx.stroke();}ctx.restore();}
  function poly(ctx,pts,r,fill=null,width=3){const q=pts.map(([x,y])=>[x+(r()-.5)*3,y+(r()-.5)*3]);if(fill){ctx.save();ctx.fillStyle=fill;ctx.beginPath();q.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();ctx.restore();}line(ctx,[...q,q[0]],r,width,2,1.2);}
  function ellipse(ctx,x,y,w,h,r,width=3){ctx.save();ctx.strokeStyle=INK;ctx.lineWidth=width;for(let p=0;p<2;p++){ctx.beginPath();ctx.ellipse(x+(r()-.5)*3,y+(r()-.5)*3,w/2+(r()-.5)*3,h/2+(r()-.5)*3,(r()-.5)*.02,0,Math.PI*2);ctx.stroke();}ctx.restore();}
  function text(ctx,s,x,y,size=28,weight=700,align='center'){ctx.save();ctx.fillStyle=INK;ctx.font=`${weight} ${size}px Caveat, cursive`;ctx.textAlign=align;ctx.textBaseline='middle';const ls=String(s).split('\n'),step=size*.86;ls.forEach((t,i)=>ctx.fillText(t,x,y+(i-(ls.length-1)/2)*step));ctx.restore();}
  function sticky(ctx,x,y,w,h,color,label,r,rot=0,fs=24){ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(rot);ctx.translate(-w/2,-h/2);ctx.shadowColor='rgba(45,34,25,.14)';ctx.shadowBlur=8;ctx.shadowOffsetX=4;ctx.shadowOffsetY=6;poly(ctx,[[2,5],[w-3,1],[w,h-4],[1,h]],r,color,1.5);ctx.shadowColor='transparent';ctx.strokeStyle='rgba(255,255,255,.28)';ctx.lineWidth=1;for(let i=0;i<6;i++){const yy=9+r()*(h-18);ctx.beginPath();ctx.moveTo(8+r()*10,yy);ctx.lineTo(w-8-r()*12,yy+(r()-.5)*2);ctx.stroke();}text(ctx,label,w/2,h/2+1,fs,700);ctx.restore();}
  function paper(ctx,x,y,w,h,r,rot=0){ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(rot);ctx.translate(-w/2,-h/2);ctx.shadowColor='rgba(45,34,25,.09)';ctx.shadowBlur=8;ctx.shadowOffsetX=4;ctx.shadowOffsetY=6;poly(ctx,[[0,4],[w-4,0],[w,h-4],[w*.82,h],[1,h-2]],r,PAPER,2);ctx.restore();}
  function arrow(ctx,x1,y1,x2,y2,r,width=3){const mx=(x1+x2)/2+(r()-.5)*14,my=(y1+y2)/2+(r()-.5)*12;line(ctx,[[x1,y1],[mx,my],[x2,y2]],r,width,2,2);const a=Math.atan2(y2-my,x2-mx),L=14;line(ctx,[[x2-L*Math.cos(a-.55),y2-L*Math.sin(a-.55)],[x2,y2],[x2-L*Math.cos(a+.55),y2-L*Math.sin(a+.55)]],r,width,2,1.2);}
  function person(ctx,x,y,s,r,pose='stand'){ellipse(ctx,x,y,22*s,24*s,r,2);line(ctx,[[x,y+12*s],[x,y+45*s]],r,2,1,1);if(pose==='point')line(ctx,[[x,y+26*s],[x+30*s,y+10*s]],r,2,1,1);else{line(ctx,[[x,y+26*s],[x-17*s,y+37*s]],r,2,1,1);line(ctx,[[x,y+26*s],[x+17*s,y+37*s]],r,2,1,1);}line(ctx,[[x,y+45*s],[x-14*s,y+73*s]],r,2,1,1);line(ctx,[[x,y+45*s],[x+14*s,y+73*s]],r,2,1,1);}
  function wall(ctx,x,y,w,h,r){paper(ctx,x,y,w,h,r,-.01);const cols=[YELLOW,PINK,BLUE,GREEN];for(let i=0;i<9;i++){const sx=x+24+(i%3)*((w-86)/3),sy=y+27+Math.floor(i/3)*48;sticky(ctx,sx,sy,48,30,cols[i%4],'',r,(r()-.5)*.08,12);}}
  function magnifier(ctx,x,y,r){ellipse(ctx,x,y,62,62,r,4);line(ctx,[[x+23,y+23],[x+71,y+70]],r,7,2,1.7);}
  function checkbox(ctx,x,y,r){poly(ctx,[[x,y],[x+18,y],[x+18,y+18],[x,y+18]],r,null,2);line(ctx,[[x+3,y+9],[x+8,y+15],[x+20,y-2]],r,3,2,1);}
  function decisionSheet(ctx,x,y,w,h,r){paper(ctx,x,y,w,h,r,.012);text(ctx,'DECISIONS',x+w/2,y+36,35,700);[0,1,2].forEach(i=>{const yy=y+78+i*48;checkbox(ctx,x+22,yy-8,r);line(ctx,[[x+56,yy],[x+w-20,yy]],r,2,1,1);});}

  function stair(ctx,steps,r){for(let i=0;i<steps.length-1;i++){const a=steps[i],b=steps[i+1],x1=a.x+a.w*.82,y1=a.y+a.h*.8,x2=b.x-18,y2=b.y+b.h*.18;line(ctx,[[x1,y1],[x1+34,y1],[x1+34,y2-24],[x2,y2-24],[x2,y2]],r,3,2,2.5);arrow(ctx,x1+44,y1-12,x2-6,y2-12,r,2.4);}}

  function drawHero(host){
    const ctx=setup(host,1200,760,'Tiered hand-drawn journey from sponsor brief to better decisions');
    const r=rng(82121);
    const steps=[
      {x:55,y:58,w:190,h:160},
      {x:267,y:170,w:200,h:112},
      {x:499,y:294,w:222,h:116},
      {x:735,y:408,w:230,h:190},
      {x:980,y:548,w:190,h:175}
    ];
    stair(ctx,steps,r);

    for(let i=0;i<4;i++) paper(ctx,steps[0].x+i*7,steps[0].y+20-i*7,steps[0].w,steps[0].h,r,(i-1.5)*.018);
    sticky(ctx,88,103,128,82,PINK,'SPONSOR\nBRIEF',r,-.035,35);

    sticky(ctx,steps[1].x,steps[1].y,steps[1].w,steps[1].h,YELLOW,'INTERROGATE\nTHE REAL\nQUESTION',r,-.02,33);
    magnifier(ctx,300,332,r);

    sticky(ctx,steps[2].x,steps[2].y,steps[2].w,steps[2].h,BLUE,'DESIGN THE\nRIGHT\nINTERVENTION',r,.018,34);
    for(let i=0;i<5;i++)person(ctx,530+i*34,444,.58,r,'stand');

    sticky(ctx,steps[3].x+8,steps[3].y-34,steps[3].w-3,86,GREEN,'MAKE THINKING\nVISIBLE',r,-.018,33);
    wall(ctx,steps[3].x,steps[3].y+54,steps[3].w,146,r);
    person(ctx,715,566,.62,r,'point');person(ctx,985,574,.60,r,'stand');

    sticky(ctx,steps[4].x+10,steps[4].y-44,steps[4].w-20,82,PINK,'BETTER\nDECISIONS',r,.025,34);
    decisionSheet(ctx,steps[4].x,steps[4].y+44,steps[4].w,160,r);
    person(ctx,1170,702,.58,r,'point');
  }

  function render(){const hero=document.querySelector('.approach-hero-art');if(hero)drawHero(hero);}
  function boot(){requestAnimationFrame(()=>requestAnimationFrame(render));}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(boot);else window.addEventListener('load',boot,{once:true});
})();
