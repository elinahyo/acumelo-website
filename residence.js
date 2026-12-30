// Orthographic model of a fictional waterfront home. Draw only on input.
window.drawResidence = (canvas, angle, time=0) => {
  const c = canvas.getContext('2d');
  const {sin,cos,PI} = Math;
  c.save();
  c.textAlign="left";
  c.scale(canvas.width/900,canvas.height/900);
  const g=c.createLinearGradient(0,0,0,900);
  ['#e77961','#ffb780','#ffe1ae','#f09376'].forEach((col,i)=>g.addColorStop(i/3,col));
  c.fillStyle=g; c.fillRect(0,0,900,900);
  function circle(x,y,r,color){
    c.beginPath(); c.arc(x,y,r,0,2*PI); c.fillStyle=color; c.fill();
  }
  circle(682,210+25*sin(time/3),118,'#ffe8b7');
  circle(682,210+25*sin(time/3),134,'#ffecb529');
  for(let i=0;i<2;i++){
    c.beginPath(); c.moveTo(0,900);
    for(let x=0;x<=910;x+=10)c.lineTo(x,300+85*i+26*cos(x/112+i*3)+10*cos(x/32));
    c.lineTo(900,900); c.fillStyle=['#ea926d','#df795f'][i]; c.fill();
  }
  const a=angle*PI/180, X=cos(a), Z=sin(a);
  const p=(x,y,z)=>[450+46*(x*X-z*Z),548+20*(z*X+x*Z)-43*y];
  function poly(color,pts){
    c.beginPath(); for(const pt of pts)c.lineTo(...p(...pt));
    c.closePath(); c.fillStyle=color;c.fill(); c.lineWidth=0.7;c.strokeStyle=color;c.stroke();
  }
  const cream=['#ffe2b0','#cd775b','#fff3ce'], coral=['#d96a47','#a5443b','#ff9366'],
    glass=['#204356','#152f46','#356377'], wood=['#8e4432','#632c37','#c7704c'];
  function box(x,z,y,w,d,h,[front,side,top]){
    const r=x+w,f=z+d,t=y+h;
    poly(side,[[r,y,z],[r,y,f],[r,t,f],[r,t,z]]);
    poly(front,[[x,y,f],[r,y,f],[r,t,f],[x,t,f]]);
    poly(top,[[x,t,z],[r,t,z],[r,t,f],[x,t,f]]);
  }
  function palms(x,z,h){
    const [tx,ty]=p(x,h,z),[bx,by]=p(x,0,z);
    c.beginPath(); c.moveTo(bx,by); c.quadraticCurveTo(bx-27,(ty+by)/2,tx,ty);
    c.strokeStyle='#622e36'; c.lineWidth=11;c.stroke();
    for(let i=0;i<12;i++){
      c.save();c.translate(tx,ty);c.scale(i%2?1:-1,1);c.rotate((i%6-2.7)*.42+.03*sin(i+time));
      c.fillStyle=['#173d42','#376456','#0c5656','#307467'][i%4];
      const w=70+35*cos(i*13);
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(w*.75,-55,w,42);c.quadraticCurveTo(w*.65,-10,0,0);c.fill();c.restore();
    }
  }
  box(-6,-5,-.72,12,10,.72,cream);
  palms(-5.3,-3.3,5.9);
  box(-4.4,-4.1,0,8.8,5,2.75,glass);
  for(let i=0;i<11;i++)box(-4.4+i*.87,.91,0,.07,.1,2.75,wood);
  for(let i=0;i<9;i++)box(4.41,-4+i*.59,0,.07,.08,2.75,wood);
  box(-4.5,-4,0,2.5,5.2,2.8,coral);
  for(let i=0;i<9;i++)box(-4.45+i*.27,1.21,0,.12,.14,2.8,cream);
  box(3.96,-4,0,.62,5.4,2.8,cream);
  box(-4.9,-4.5,2.7,9.9,6.3,.35,cream);
  box(-3.6,-4,3,5.6,4.5,2.55,glass);
  for(let i=0;i<8;i++)box(-3.6+i*.78,.5,3,.06,.13,2.6,wood);
  box(2,-4,3,2.25,4.5,2.55,coral);
  for(let i=0;i<9;i++)box(2+i*.26,.5,3,.11,.23,2.6,wood);
  box(-4.1,-4.1,3,.5,5,2.6,cream);
  box(-4.2,-4.2,5.55,8.8,5.45,.4,cream);
  box(-4.65,1.6,3,9.35,.06,.9,['#45707899','#35708877','#ffe3ca']);
  for(let i=0;i<8;i++)box(-4.65+i*1.33,1.6,3,.04,.05,.9,wood);
  box(-3.6,2,0,8.6,2.4,.08,['#3f9393','#187a82','#45b6b1']);
  for(let i=0;i<45;i++){
    const x=-3.3+(i*1.521)%7.8+.13*sin(time*2+i),z=2.16+(i*.38)%2.1;
    poly('#9be9cd',[[x,.1,z],[x+.48,.1,z+.025],[x+.22,.1,z+.08]]);
  }
  palms(5.25,-2,5.3); palms(-4.7,2.9,3.95);
  c.fillStyle='#542a34';c.font='bold 23px sans-serif';c.letterSpacing='6px';c.fillText('TERRA    /    VILLA 01',52,72);
  c.restore();
};
