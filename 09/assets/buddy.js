// Shared by the 3D build and the phone timer: what he looks like, how his face is drawn, and the timer itself.

export const INK = '#1d1c21', CREAM = '#fbf6ee', BLUSH = '#ffb49a';

export const KINDS = {
  cat:    {n:'Cat',    c:'#ff8a2a'},
  bear:   {n:'Bear',   c:'#b07a52'},
  frog:   {n:'Frog',   c:'#4fd16e'},
  robot:  {n:'Robot',  c:'#3d9bff'},
  tomato: {n:'Tomato', c:'#ff4a3a'}
};

export const COLORS = [
  ['Orange','#ff8a2a'], ['Sunny','#ffc93c'], ['Lime','#9be15d'], ['Leaf','#4fd16e'], ['Aqua','#2fd0c8'], ['Sky','#3d9bff'],
  ['Grape','#8a63ff'], ['Tomato','#ff4a3a'], ['Cocoa','#b07a52'], ['Charcoal','#3a3740'], ['Cream','#f3ead9']
];

export const mmss = s => { s = Math.max(0, Math.ceil(s)); return String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0') };
export const rgb565 = hex => { const n = parseInt(hex.slice(1),16), r = n>>16&255, g = n>>8&255, b = n&255; return '0x' + (((r>>3)<<11)|((g>>2)<<5)|(b>>3)).toString(16).toUpperCase().padStart(4,'0') };
export const isLight = hex => { const n = parseInt(hex.slice(1),16), r = (n>>16&255)/255, g = (n>>8&255)/255, b = (n&255)/255; return .2126*r + .7152*g + .0722*b > .62 };
export const cleanName = v => (v||'').replace(/[^A-Za-z0-9 \-]/g,'').replace(/\s+/g,' ').trim().slice(0,12);
export const okKind = k => Object.prototype.hasOwnProperty.call(KINDS, k) ? k : 'cat';
export const okColor = c => /^#[0-9a-f]{6}$/i.test(c||'') ? c.toLowerCase() : null;

export const rrPath = (c,x,y,w,h,r) => { c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath() };

// His face, drawn the same way the Arduino code draws it on the 280 x 240 screen.
// look: 0 open, 1 blink, 2 happy, 3 focused
export function drawFace(c, s){
  const W = c.canvas.width, H = c.canvas.height, k = W/280;
  if(s.mode === 'off'){
    c.fillStyle = '#141318'; c.fillRect(0,0,W,H);
    const g = c.createLinearGradient(0,0,W,H); g.addColorStop(0,'rgba(255,255,255,.12)'); g.addColorStop(.42,'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0,0,W,H);
    c.fillStyle = 'rgba(255,255,255,.22)'; c.font = '500 ' + (17*k) + 'px Fredoka, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('z z z', W/2, H/2);
    return;
  }
  const circ = (x,y,r) => { c.beginPath(); c.arc(x*k,y*k,r*k,0,Math.PI*2); c.fill() };
  const rr = (x,y,w,h,r) => { rrPath(c,x*k,y*k,w*k,h*k,r*k); c.fill() };
  const line = (x1,y1,x2,y2) => { c.beginPath(); c.moveTo(x1*k,(y1+1)*k); c.lineTo(x2*k,(y2+1)*k); c.stroke() };
  c.fillStyle = CREAM; c.fillRect(0,0,W,H);
  c.fillStyle = BLUSH; circ(60,158,9); circ(220,158,9);
  const kind = s.kind || 'cat';
  if(kind === 'robot'){ c.fillStyle = INK; rr(122,146,36,8,4) }
  else if(kind === 'cat'){
    c.fillStyle = INK; circ(131,150,7); c.fillStyle = CREAM; circ(131,146,7);
    c.fillStyle = INK; circ(149,150,7); c.fillStyle = CREAM; circ(149,146,7);
    c.fillStyle = INK; c.beginPath(); c.moveTo(134*k,136*k); c.lineTo(146*k,136*k); c.lineTo(140*k,142*k); c.closePath(); c.fill();
    c.strokeStyle = INK; c.lineWidth = 3*k; c.lineCap = 'round';
    line(14,140,46,147); line(14,160,46,155); line(266,140,234,147); line(266,160,234,155);
  }
  else if(kind === 'bear'){ c.fillStyle = INK; circ(140,162,6); c.fillStyle = CREAM; circ(140,158,6); c.fillStyle = INK; rr(129,136,22,14,7) }
  else if(kind === 'frog'){ c.fillStyle = INK; circ(140,140,20); c.fillStyle = CREAM; circ(140,133,20) }
  else { c.fillStyle = INK; circ(140,150,8); c.fillStyle = CREAM; circ(140,145,8) }
  const look = s.look || 0;
  for(const x of [95,185]){
    c.fillStyle = INK;
    if(look === 1) rr(x-18,100,36,8,4);
    else if(look === 2){ circ(x,112,22); c.fillStyle = CREAM; circ(x,122,22) }
    else if(look === 3){ rr(x-18,92,36,24,12); c.fillStyle = '#fff'; circ(x-6,99,4) }
    else { rr(x-20,66,40,70,20); c.fillStyle = '#fff'; circ(x-7,84,8); circ(x+8,114,4) }
  }
  if(s.big || s.small){
    c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'top';
    c.font = '700 ' + (20*k) + 'px "JetBrains Mono", ui-monospace, monospace'; c.fillText(s.big || '', W/2, 178*k);
    c.font = '700 ' + (10*k) + 'px "JetBrains Mono", ui-monospace, monospace'; c.fillText(s.small || '', W/2, 208*k);
  }
}

// What his face says for a timer state
export function faceText(t, name){
  const left = t.remaining();
  if(t.mode === 'rest') return {look:0, big:"hi, I'm " + name, small:'tap my face to focus'};
  if(!t.running) return {look:0, big:'paused ' + mmss(left), small:'tap to keep going'};
  if(t.mode === 'break') return {look:2, big:'break ' + mmss(left), small:'stretch and drink water'};
  return {look:3, big:'focus ' + mmss(left), small:"you've got this"};
}

// A real pomodoro timer. Times are wall-clock, so it keeps counting while the tab sleeps.
export class Timer {
  constructor(o = {}){
    this.f = o.f || 25; this.b = o.b || 5; this.on = o.on || (() => {});
    this.mode = 'rest'; this.running = false; this.left = this.f*60; this.endsAt = 0; this.rounds = 0; this.speed = 1;
  }
  dur(m){ return (m === 'break' ? this.b : this.f)*60 }
  remaining(){ return this.running ? Math.max(0, (this.endsAt - Date.now())*this.speed/1000) : this.left }
  total(){ return this.dur(this.mode === 'break' ? 'break' : 'focus') }
  start(){
    if(this.running) return;
    const fresh = this.mode === 'rest';
    if(fresh){ this.mode = 'focus'; this.left = this.dur('focus') }
    this.running = true; this.endsAt = Date.now() + this.left*1000/this.speed;
    this.on(fresh ? 'start' : 'resume');
  }
  pause(){ if(!this.running) return; this.left = this.remaining(); this.running = false; this.on('pause') }
  toggle(){ this.running ? this.pause() : this.start() }
  reset(){ this.mode = 'rest'; this.running = false; this.speed = 1; this.left = this.dur('focus'); this.on('reset') }
  setTimes(f, b){ this.f = f; this.b = b; if(this.mode === 'rest') this.left = this.dur('focus') }
  setSpeed(s){ const l = this.remaining(); this.speed = s; if(this.running) this.endsAt = Date.now() + l*1000/s }
  next(now){
    const at = this.running && !now ? Math.min(this.endsAt, Date.now()) : Date.now();
    if(this.mode === 'focus'){
      this.rounds++; this.mode = 'break'; this.left = this.dur('break');
      if(this.running) this.endsAt = at + this.left*1000/this.speed;
      this.on('break');
    } else {
      this.mode = 'rest'; this.running = false; this.left = this.dur('focus'); this.on('done');
    }
  }
  skip(){ if(this.mode !== 'rest') this.next(true) }
  tick(){ let n = 0; while(this.running && this.remaining() <= 0 && n++ < 3) this.next(); return this.remaining() }
  toJSON(){ return {f:this.f, b:this.b, mode:this.mode, running:this.running, left:this.left, endsAt:this.endsAt, rounds:this.rounds} }
  restore(j){ if(!j) return; ['f','b','mode','running','left','endsAt','rounds'].forEach(k => { if(j[k] !== undefined) this[k] = j[k] }); this.speed = 1 }
}

// A flat drawing of him, for the phone timer and the pickers.
export function buddySVG(kind, color, name, o = {}){
  kind = okKind(kind); color = okColor(color) || KINDS[kind].c;
  const st = 'stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"';
  const light = isLight(color);
  const tint = light ? 'rgba(29,28,33,.12)' : 'rgba(255,255,255,.4)';
  let back = '', front = '';
  const ear = (side, inner) => '<g class="ear ' + side + '">' + inner + '</g>';
  if(kind === 'cat'){
    back += ear('l', '<path d="M40 104 L66 -2 L124 44 Z" fill="' + color + '" ' + st + '/><path d="M64 76 L74 22 L104 46 Z" fill="' + tint + '"/>');
    back += ear('r', '<path d="M260 104 L234 -2 L176 44 Z" fill="' + color + '" ' + st + '/><path d="M236 76 L226 22 L196 46 Z" fill="' + tint + '"/>');
  }
  if(kind === 'bear'){
    back += ear('l', '<circle cx="58" cy="52" r="42" fill="' + color + '" ' + st + '/><circle cx="62" cy="56" r="20" fill="' + tint + '"/>');
    back += ear('r', '<circle cx="242" cy="52" r="42" fill="' + color + '" ' + st + '/><circle cx="238" cy="56" r="20" fill="' + tint + '"/>');
  }
  if(kind === 'frog'){
    back += ear('l', '<circle cx="92" cy="40" r="46" fill="' + color + '" ' + st + '/>') + ear('r', '<circle cx="208" cy="40" r="46" fill="' + color + '" ' + st + '/>');
  }
  if(kind === 'robot'){
    back += '<path d="M150 30 V2" stroke="' + INK + '" stroke-width="6"/><circle cx="150" cy="-4" r="11" fill="#ffd23f" ' + st + '/>';
    back += '<rect x="6" y="114" width="22" height="56" rx="8" fill="#b8bcc6" ' + st + '/><rect x="272" y="114" width="22" height="56" rx="8" fill="#b8bcc6" ' + st + '/>';
  }
  if(kind === 'tomato'){
    const sep = [-70,-35,0,35,70].map(a => '<ellipse cx="150" cy="16" rx="12" ry="30" fill="#52c46c" ' + st.replace('6','5') + ' transform="rotate(' + a + ' 150 40)"/>').join('');
    front += sep + '<rect x="144" y="-6" width="12" height="26" rx="6" fill="#2f9e5a" ' + st.replace('6','5') + '/>';
  }
  const r = kind === 'robot' ? 'rx="56" ry="56"' : 'rx="100" ry="96"';
  const plateText = light ? INK : CREAM;
  let face = '';
  if(o.face){
    const m = {
      tomato:'<circle cx="140" cy="150" r="8" fill="'+INK+'"/><circle cx="140" cy="145" r="8" fill="'+CREAM+'"/>',
      robot:'<rect x="122" y="146" width="36" height="8" rx="4" fill="'+INK+'"/>',
      cat:'<circle cx="131" cy="150" r="7" fill="'+INK+'"/><circle cx="131" cy="146" r="7" fill="'+CREAM+'"/><circle cx="149" cy="150" r="7" fill="'+INK+'"/><circle cx="149" cy="146" r="7" fill="'+CREAM+'"/><path d="M134 136 H146 L140 142 Z" fill="'+INK+'"/><path d="M14 141 L46 148 M14 161 L46 156 M266 141 L234 148 M266 161 L234 156" stroke="'+INK+'" stroke-width="3" stroke-linecap="round"/>',
      bear:'<circle cx="140" cy="162" r="6" fill="'+INK+'"/><circle cx="140" cy="158" r="6" fill="'+CREAM+'"/><rect x="129" y="136" width="22" height="14" rx="7" fill="'+INK+'"/>',
      frog:'<circle cx="140" cy="140" r="20" fill="'+INK+'"/><circle cx="140" cy="133" r="20" fill="'+CREAM+'"/>'
    }[kind];
    const eye = x => '<rect x="'+(x-20)+'" y="66" width="40" height="70" rx="20" fill="'+INK+'"/><circle cx="'+(x-7)+'" cy="84" r="8" fill="#fff"/><circle cx="'+(x+8)+'" cy="114" r="4" fill="#fff"/>';
    face = '<g transform="translate(74 92) scale(.5429 .5)"><circle cx="60" cy="158" r="9" fill="'+BLUSH+'"/><circle cx="220" cy="158" r="9" fill="'+BLUSH+'"/>' + m + '<g class="eyes">' + eye(95) + eye(185) + '</g></g>';
  }
  const crop = o.crop ? '0 -16 300 270' : '0 -16 300 368';
  // his body sits on the base: arms, a tummy, two feet, and a tail for the cat and the bear
  const tail = o.crop ? '' : kind === 'cat' ? '<path d="M190 300 C 246 306 270 272 262 238 C 258 222 268 210 280 218" fill="none" stroke="' + INK + '" stroke-width="31" stroke-linecap="round"/><path d="M190 300 C 246 306 270 272 262 238 C 258 222 268 210 280 218" fill="none" stroke="' + color + '" stroke-width="19" stroke-linecap="round"/>'
    : kind === 'bear' ? '<circle cx="214" cy="284" r="17" fill="' + color + '" ' + st + '/>' : '';
  const body = o.crop ? '' :
    '<ellipse cx="102" cy="256" rx="16" ry="25" transform="rotate(20 102 256)" fill="' + color + '" ' + st + '/><ellipse cx="198" cy="256" rx="16" ry="25" transform="rotate(-20 198 256)" fill="' + color + '" ' + st + '/>' +
    '<rect x="104" y="226" width="92" height="72" rx="26" fill="' + color + '" ' + st + '/>' +
    '<ellipse cx="150" cy="264" rx="27" ry="22" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="4"/>';
  const feet = o.crop ? '' : '<ellipse cx="124" cy="291" rx="22" ry="12" fill="' + color + '" ' + st + '/><ellipse cx="176" cy="291" rx="22" ry="12" fill="' + color + '" ' + st + '/>';
  const base = o.crop ? '' :
    '<rect x="50" y="284" width="200" height="58" rx="24" fill="' + CREAM + '" ' + st + '/>' +
    '<rect x="92" y="307" width="116" height="27" rx="13.5" fill="' + color + '" ' + st.replace('6','4') + '/>' +
    '<text x="150" y="326.5" text-anchor="middle" font-family="Fredoka, Arial Rounded MT Bold, sans-serif" font-weight="600" font-size="17" fill="' + plateText + '">' + String(name || '').replace(/[&<>"]/g,'') + '</text>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + crop + '"' + (o.anim ? ' class="critter"' : '') + ' role="img" aria-label="' + (name ? String(name).replace(/[&<>"]/g,'') + ', a ' : 'A ') + KINDS[kind].n.toLowerCase() + ' desk buddy">' +
    tail + base + body + feet + back +
    '<rect x="22" y="28" width="256" height="222" ' + r + ' fill="' + color + '" ' + st + '/>' +
    '<rect x="66" y="78" width="168" height="144" rx="26" fill="' + INK + '"/>' +
    '<rect x="74" y="86" width="152" height="128" rx="18" fill="' + CREAM + '"/>' +
    face + front + '</svg>';
}
