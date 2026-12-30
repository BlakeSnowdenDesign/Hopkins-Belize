(()=>{const D=__DATA__,sec=document.getElementById('fly'),cv=sec.querySelector('canvas'),g=cv.getContext('2d'),out=sec.querySelector('.fly-w'),box=sec.querySelector('.fly-b'),[sw,btn]=sec.querySelectorAll('button');
const imgs=[...sec.querySelectorAll('img')],pts=D.outer,cx=pts.map(p=>p[0]),cy=pts.map(p=>p[1]),mx=(Math.min(...cx)+Math.max(...cx))/2,my=(Math.min(...cy)+Math.max(...cy))/2,pw=Math.max(...cx)-Math.min(...cx),ph=Math.max(...cy)-Math.min(...cy);
const l2=D.lot2.reduce((a,p)=>[a[0]+p[0]/D.lot2.length,a[1]+p[1]/D.lot2.length],[0,0]),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=(a,b,v)=>{v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const Z=11000,SW=1000,CUT=[1800,4200,6600,9000,11600,15800],E=16800;const pic=[];let man=0,view=0,T=0,raf=0,t0=0,W=0,H=0,k=1;
function size(){W=cv.offsetWidth;H=cv.offsetHeight;const z=innerWidth>=__BP__?parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--z'))||1:1;k=Math.min(z*(devicePixelRatio||1),1800/W);cv.width=Math.round(W*k);cv.height=Math.round(H*k)}
function path(p,close){g.beginPath();p.forEach((q,i)=>i?g.lineTo(...X(q)):g.moveTo(...X(q)));close&&g.closePath()}
let X;
function trace(p,q){let n=0;const s=p.map(X),d=s.map((a,i)=>i?Math.hypot(a[0]-s[i-1][0],a[1]-s[i-1][1]):0);const tot=d.reduce((a,b)=>a+b,0)*q;g.beginPath();g.moveTo(...s[0]);for(let i=1;i<s.length;i++){if(n+d[i]<=tot){g.lineTo(...s[i]);n+=d[i]}else{const f=(tot-n)/d[i];g.lineTo(s[i-1][0]+(s[i][0]-s[i-1][0])*f,s[i-1][1]+(s[i][1]-s[i-1][1])*f);break}}g.stroke()}
function draw(){if(!W)return;const tall=H>W,B=D.L[3],w0=Math.min(B[2],B[3]*W/H)*.995,h0=w0*H/W;
const w1=tall?Math.max(pw/.8,ph/.52*W/H):ph/.84*W/H,h1=w1*H/W,ex=tall?mx:mx-w1*.17,ey=tall?my+h1*.2:my;
const sx=cl(mx,B[0]+w0/2,B[0]+B[2]-w0/2),sy=cl(my,B[1]+h0/2,B[1]+B[3]-h0/2);
const u=cl(T/Z,0,1),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,w=w0*Math.pow(w1/w0,e),q=(w-w1)/(w0-w1),x=ex+(sx-ex)*q,y=ey+(sy-ey)*q,s=W/w,h=w*H/W;
X=p=>[(p[0]-x+w/2)*s,(p[1]-y+h/2)*s];g.setTransform(k,0,0,k,0,0);g.globalAlpha=1;g.fillStyle='#0C2622';g.fillRect(0,0,W,H);g.imageSmoothingQuality='medium';
let full=3;for(let i=0;i<3;i++){const b=D.L[i],c=X(b);if(w<=b[2]*.75&&c[0]+b[2]*s*.13<0&&c[1]+b[3]*s*.2<0&&c[0]+b[2]*s*.87>W&&c[1]+b[3]*s*.8>H){full=i;break}}for(let i=full;i>=0;i--){const b=D.L[i],a=i==3?1:1-sm(b[2]*.75,b[2]*1.5,w);if(a<=0||!pic[i])continue;g.globalAlpha=a;const c=X(b);const x0=cl(-c[0]/s,0,b[2]),x1=cl((W-c[0])/s,0,b[2]),y0=cl(-c[1]/s,0,b[3]),y1=cl((H-c[1])/s,0,b[3]),r=pic[i].width/b[2];if(x1-x0>1&&y1-y0>1)g.drawImage(pic[i],x0*r,y0*r,(x1-x0)*r,(y1-y0)*r,c[0]+x0*s,c[1]+y0*s,(x1-x0)*s,(y1-y0)*s);}
g.globalAlpha=1;g.lineJoin=g.lineCap='round';
const far=sm(3000,6200,w),m=tall?.75:1,st=state(T),ys=[Math.min(...cy)-34,Math.max(...cy)+34];
const q0=Math.max(.4,1-far*.5)*m,run=st.p>0&&st.p<1,gl=run?Math.sin(st.p*Math.PI):0,ring=[...pts,pts[0]],two=[...D.lot2,D.lot2[0]];
const lay=n=>{if(n){glow(ring,'255,196,96',.75+.5*gl,q0,52*s);plat(s);path(pts,1);g.strokeStyle='#10302B';g.lineWidth=1.6*m;g.stroke();path(two);g.strokeStyle='#F26A0A';g.lineWidth=4.5*q0;g.stroke()}
else{color(m,far,s,w,tall);glow(ring,'255,214,130',.6+.5*gl,q0,0);path(ring);g.strokeStyle='#FFF4DC';g.lineWidth=3.2*q0;g.stroke();glow(two,'255,122,26',.7+.4*gl,q0,0);path(two);g.strokeStyle='#FF8A2E';g.lineWidth=4*q0;g.stroke();names(w,tall)}};
if(!run)lay(st.p<=0?st.a:st.b);else{const Y=X([0,ys[0]+(ys[1]-ys[0])*st.p])[1];g.save();g.beginPath();g.rect(0,Y,W,H);g.clip();lay(st.a);g.restore();g.save();g.beginPath();g.rect(0,-9,W,Y+9);g.clip();lay(st.b);g.restore();
let xs=[];for(let i=0;i<pts.length;i++){const a=X(pts[i]),c=X(pts[(i+1)%pts.length]);if((a[1]-Y)*(c[1]-Y)<=0&&a[1]!=c[1])xs.push(a[0]+(c[0]-a[0])*(Y-a[1])/(c[1]-a[1]))}
if(xs.length>1){const pad=30*s+8*m,x0=Math.min(...xs)-pad,x1=Math.max(...xs)+pad;for(const[wd,c]of[[34,'rgba(255,122,26,.12)'],[22,'rgba(255,122,26,.2)'],[12,'rgba(255,150,40,.45)'],[6,'rgba(255,190,90,.9)'],[2.5,'#FFFBEF']]){g.strokeStyle=c;g.lineWidth=wd*q0;g.beginPath();g.moveTo(x0,Y);g.lineTo(x1,Y);g.stroke()}}}
if(far>0){g.globalAlpha=far;const c=X(l2),n=tall?20:25;g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.moveTo(c[0],c[1]-8);g.lineTo(c[0],c[1]-46);g.stroke();label('Lot 2',c[0],c[1]-54,n);g.globalAlpha=1}
const ft=50000*h/h0;out.textContent=T<=0?'50,000 feet up':'About '+(Math.round(ft/(ft>10000?500:100))*(ft>10000?500:100)).toLocaleString('en-US')+' feet up';
const end=T>=E;box.style.visibility=end?'visible':'hidden';if(end)sw.textContent=view?'See the lots in color':'See the plat'}
function label(t,x,y,z){g.textAlign='center';g.font='700 '+z+'px Satoshi,sans-serif';g.lineWidth=z/4.5;g.strokeStyle='rgba(8,28,24,.85)';g.strokeText(t,x,y);g.fillStyle='#fff';g.fillText(t,x,y)}
function glow(p,c,a,m,base){g.save();g.globalCompositeOperation='lighter';path(p);for(const[w,o]of[[44,.06],[30,.09],[20,.13],[12,.2],[7,.3]]){g.strokeStyle='rgba('+c+','+Math.min(1,o*a)+')';g.lineWidth=w*m+base;g.stroke()}g.restore()}
function plat(s){const b=D.plat,c=X(b);if(pic[4])g.drawImage(pic[4],c[0],c[1],b[2]*s,b[3]*s);path(D.lot2,1);g.fillStyle='rgba(255,122,26,.2)';g.fill()}
function color(m,far,s,w,tall){const n=1-far;D.lots.forEach(([c,p])=>{path(p,1);g.globalAlpha=.52;g.fillStyle=c;g.fill()});g.globalAlpha=n;D.lots.forEach(([c,p])=>{path(p,1);g.strokeStyle=c;g.lineWidth=3.4*m;g.stroke()});
g.globalAlpha=n*.95;path(D.street,1);g.fillStyle='#C9D3CE';g.fill();g.strokeStyle='#C9D3CE';g.lineWidth=12.2/D.mpp*s;path(D.turn);g.stroke();for(const i of[0,2]){const c=X(D.turn[i]);g.beginPath();g.arc(c[0],c[1],13.2/D.mpp*s,0,7);g.fill()}g.globalAlpha=1}
function names(w,tall){g.globalAlpha=1-sm(1500,2600,w);if(g.globalAlpha>0)for(const[t,p]of D.names){const c=X(p),b=t=='Lot 2';label(t,c[0],c[1],b?(tall?17:27):(tall?13:19));b&&!tall&&label('5.397 acres',c[0],c[1]+22,15)}g.globalAlpha=1}
function state(t){if(man)return{a:1-view,b:view,p:man};let a=0,p=0;for(const c of CUT){if(t>=c+SW)a=1-a;else if(t>c){p=(t-c)/SW;break}else break}return{a,b:1-a,p}}
function tick(n){if(!t0)t0=n;T=Math.min(n-t0,E);draw();raf=T<E?requestAnimationFrame(tick):0}
function swap(){cancelAnimationFrame(raf);view=1-view;let s=0;const f=n=>{s=s||n;man=still?1:Math.min(1,(n-s)/SW+.001);draw();if(man<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
function play(){cancelAnimationFrame(raf);t0=man=view=0;raf=requestAnimationFrame(tick)}
btn.onclick=play;sw.onclick=swap;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;window.__fly=t=>{cancelAnimationFrame(raf);man=0;T=t;draw()};
Promise.all([...imgs.map((m,i)=>m.decode().then(()=>self.createImageBitmap?createImageBitmap(m):m).catch(()=>m).then(v=>{pic[i]=v})),document.fonts.load('700 20px Satoshi').catch(()=>{})]).then(()=>{size();if(still)T=E;draw();if(still)btn.remove();else new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();setTimeout(play,700)}},{threshold:.4}).observe(cv)});
addEventListener('resize',()=>requestAnimationFrame(()=>{size();draw()}))})();
