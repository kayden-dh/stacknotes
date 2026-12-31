/* ---- Stack Notes picture set: every object is drawn from simple isometric blocks ---- */
const INK='#1b2a4a';
const pt=(x,y,z=0)=>[(x-y)*.866,(x+y)*.5-z];
const poly=(ps,f,s=INK,w=1.5)=>`<polygon points="${ps.map(p=>pt(...p).map(n=>n.toFixed(1)).join()).join(' ')}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`;
const box=(x,y,z,w,d,h,[t,l,r])=>poly([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],l)+poly([[x+w,y+d,z],[x+w,y,z],[x+w,y,z+h],[x+w,y+d,z+h]],r)+poly([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],t);
/* draw flat art on a face: left face (x across, up is minus), right face, top */
const onL=(x,y,z,s)=>{const[a,b]=pt(x,y,z);return`<g transform="matrix(.866 .5 0 1 ${a} ${b})">${s}</g>`};
const onR=(x,y,z,s)=>{const[a,b]=pt(x,y,z);return`<g transform="matrix(.866 -.5 0 1 ${a} ${b})">${s}</g>`};
const onT=(x,y,z,s)=>{const[a,b]=pt(x,y,z);return`<g transform="matrix(.866 .5 -.866 .5 ${a} ${b})">${s}</g>`};
const re=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const cyl=(z,r,h,t,s)=>{const a=r*1.2247,b=r*.7071;return`<path d="M${-a},${-z-h}V${-z}A${a},${b} 0 0 0 ${a},${-z}V${-z-h}Z" fill="${s}" stroke="${INK}" stroke-width="1.5"/><path d="M${a*.35},${-z-h+b*.94}V${-z+b*.94}A${a},${b} 0 0 0 ${a},${-z}V${-z-h}Z" fill="${INK}" opacity=".13"/><ellipse cy="${-z-h}" rx="${a}" ry="${b}" fill="${t}" stroke="${INK}" stroke-width="1.5"/>`};
const parcel=(x=0,y=0,z=0,q=1)=>box(x-9*q,y-9*q,z,18*q,18*q,14*q,['#f6cf96','#e3ad69','#cf9450'])+poly([[x-3*q,y-9*q,z+14*q],[x+3*q,y-9*q,z+14*q],[x+3*q,y+9*q,z+14*q],[x-3*q,y+9*q,z+14*q]],'#fff3df',INK,.8);
const A={
 server:()=>box(-22,-22,0,44,44,82,['#6f8fd8','#34508f','#263c70'])+[0,1,2,3].map(i=>onL(-22,22,76-i*19,re(4,0,36,14,'#1d2f5c',2)+re(8,5,14,3.5,'#6f8fd8',1.5)+`<circle cx="31" cy="7" r="2.600" fill="${i==2?'#ffd166':'#5fe3a1'}"/><circle cx="36" cy="7" r="1.800" fill="#5fe3a1"/>`)).join('')+onR(22,22,70,[0,1,2,3,4].map(i=>re(9,i*7,26,2.5,'#1d2f5c',1)).join('')),
 database:()=>[0,1,2].map(i=>cyl(i*24,27,20,'#e4eeff',['#2f6bff','#4d82ff','#6b98ff'][i])+`<circle cx="-20" cy="${-i*24-2}" r="2.600" fill="#fff"/><path d="M-12,${-i*24+3}q9,4 20,4" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round" opacity=".75"/>`).join(''),
 cache:o=>box(-32,-32,0,64,64,7,['#3fbf97','#2b9474','#217860'])+onT(-32,-32,7,[0,1,2,3].map(i=>re(10+i*12.5,3,5,58,'#ffd166',1)+re(3,10+i*12.5,58,5,'#ffd166',1)).join(''))+box(-22,-22,7,44,44,13,['#3b4a75','#26345c','#1c2747'])+onT(-22,-22,20,`<path d="M25,6L12,25H21L18,39L33,18H24Z" fill="#ffd166" stroke="${INK}" stroke-width="1.200" stroke-linejoin="round"/>`)+(o?parcel(0,0,20,1.25):''),
 laptop:()=>box(-30,-18,0,60,42,4,['#dfe7f5','#b3c0d8','#98a7c4'])+onT(-30,-18,4,re(6,8,48,16,'#7d8db0',2)+re(21,28,18,10,'#c2cde2',2))+box(-30,-22,4,60,4,42,['#dfe7f5','#dfe7f5','#98a7c4'])+onL(-30,-18,46,re(4,4,52,33,'#2f6bff',2)+re(9,9,20,4,'#fff',2)+re(9,17,42,3,'#a9c5ff',1.5)+re(9,23,34,3,'#a9c5ff',1.5)),
 phone:()=>box(-17,-4,0,34,8,66,['#4a5a86','#1d2f5c','#16244a'])+onL(-17,4,66,re(3,5,28,54,'#eaf2ff',3)+re(7,10,20,12,'#2f6bff',2)+[0,1,2,3].map(i=>re(7+(i%2)*11,26+(i>>1)*11,9,9,['#ff8f5a','#ffd166','#3fbf97','#b38bff'][i],2)).join('')+re(11,51,12,3,'#9db1d8',1.5)),
 cloud:()=>{const c=[[-26,-24,17],[-6,-38,22],[19,-32,18],[31,-20,13]],d=(dy,f,s)=>c.map(([x,y,r])=>`<circle cx="${x}" cy="${y+dy}" r="${r+(s?1.5:0)}" fill="${s?INK:f}"/>`).join('')+`<rect x="${-34-(s?1.5:0)}" y="${-25+dy-(s?1.5:0)}" width="${70+(s?3:0)}" height="${18+(s?3:0)}" rx="9" fill="${s?INK:f}"/>`;return d(6,'',1)+d(0,'',1)+d(6,'#a9c5ff')+d(0,'#fff')+`<path d="M2,-14V-34M-6,-27L2,-35L10,-27" fill="none" stroke="#2f6bff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`},
 queue:()=>box(-46,-14,0,92,28,14,['#56607a','#8d9bbb','#6d7a9a'])+onL(-46,14,14,[0,1,2,3,4,5].map(i=>`<circle cx="${9+i*15}" cy="7" r="4.200" fill="#dfe7f5" stroke="${INK}" stroke-width="1.200"/>`).join(''))+parcel(-30,0,14)+parcel(0,0,14)+parcel(30,0,14),
 bank:()=>box(-32,-26,0,64,56,6,['#eef2fa','#c5cfe2','#aab7d0'])+box(-26,-22,6,52,44,36,['#fff','#e6ecf7','#bccae3'])+onL(-26,22,42,[0,1,2,3].map(i=>re(3+i*13,2,7,33,'#fff',1,`stroke="${INK}" stroke-width="1"`)).join(''))+poly([[30,26,42],[30,-26,42],[0,-26,64],[0,26,64]],'#2458d8')+poly([[-30,26,42],[30,26,42],[0,26,64]],'#6b98ff')+onL(0,26,50,`<circle r="5" fill="#ffd166" stroke="${INK}" stroke-width="1.200"/>`),
 tower:()=>box(-20,-20,0,40,40,6,['#dfe7f5','#b3c0d8','#98a7c4'])+`<g stroke="${INK}" stroke-width="2.200" fill="none" stroke-linecap="round"><path d="M-17,-6L-3,-86M17,-6L3,-86M-17,-6L12,-34L-10,-46L7,-64L-5,-72M17,-6L-12,-34L10,-46L-7,-64L5,-72M-12,-34H12M-7,-64H7"/></g><rect x="-6" y="-98" width="12" height="14" rx="3" fill="#ff8f5a" stroke="${INK}" stroke-width="1.500"/><g stroke="#2f6bff" stroke-width="3" fill="none" stroke-linecap="round"><path d="M13,-99q7,8 0,16M21,-104q12,13 0,26M-13,-99q-7,8 0,16M-21,-104q-12,13 0,26"/></g>`,
 lock:()=>{const s=onL(-24,0,44,`<path d="M11,4V-14A13,14 0 0 1 37,-14V4" fill="none" stroke="${INK}" stroke-width="10"/><path d="M11,4V-14A13,14 0 0 1 37,-14V4" fill="none" stroke="#c9d4ea" stroke-width="6.500"/>`);return s+box(-24,-10,0,48,20,42,['#ffe19a','#ffc93f','#e0a41f'])+onL(-24,10,42,`<circle cx="24" cy="17" r="5.500" fill="${INK}"/><path d="M22,18H26L28,31H20Z" fill="${INK}"/>`)},
 key:()=>onL(-34,0,34,`<g stroke="${INK}" stroke-width="1.500" stroke-linejoin="round" transform="translate(3 4)"><path d="M26,0H66V20H58V10H52V17H45V10H26Z" fill="#e0a41f"/></g><g stroke="${INK}" stroke-width="1.500" stroke-linejoin="round"><path d="M26,0H66V20H58V10H52V17H45V10H26Z" fill="#ffc93f"/><path fill-rule="evenodd" d="M14,-13a18,18 0 1 0 .1,0ZM14,-3a8,8 0 1 1 -.1,0Z" fill="#ffc93f"/></g>`),
 signpost:()=>cyl(0,14,6,'#dfe7f5','#98a7c4')+re(-3,-90,6,86,'#8d9bbb',2,`stroke="${INK}" stroke-width="1.500"`)+[['#2f6bff',1,-84],['#3fbf97',-1,-64],['#ff8f5a',1,-44]].map(([c,d,y])=>`<path transform="translate(0 ${y}) scale(${d} 1)" d="M-14,0H24L34,8L24,16H-14Z" fill="${c}" stroke="${INK}" stroke-width="1.500" stroke-linejoin="round"/>`).join('')
};

/* ---- people: adult proportions, turned slightly to the right, looking at a phone or working ---- */
const sk2=(w=1.3)=>`stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const limb=(d,c,w)=>`<path d="${d}" fill="none" ${sk2(w+2.6)}/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const HAIR={
 short:c=>`<path d="M-9,-97Q-12,-111 1,-112Q12,-112 10,-101Q6,-106 0,-104.500Q-4,-103.500 -5,-98L-6,-94Q-9,-94 -9,-97Z" fill="${c}" ${sk2()}/>`,
 bun:c=>`<circle cx="-7" cy="-112" r="5" fill="${c}" ${sk2()}/><path d="M-9,-95Q-13,-111 1,-112Q12,-112 10,-100Q4,-102 1,-107Q-1,-100 -5,-97L-6,-92Q-9,-92 -9,-95Z" fill="${c}" ${sk2()}/>`,
 long:c=>`<path d="M-8,-96Q-10,-112 1,-112Q12,-112 10,-101Q4,-102 2,-107Q-1,-101 -5,-98Q-4,-88 -6,-79Q-12,-76 -15,-80Q-10,-88 -8,-96Z" fill="${c}" ${sk2()}/>`,
 curly:c=>`<path d="M-6,-93Q-12,-93 -11,-98Q-15,-102 -11,-106Q-11,-112 -5,-112Q-1,-117 4,-113Q10,-114 11,-108Q14,-104 9.500,-101Q5,-105 0,-103Q-4,-102 -5,-97Z" fill="${c}" ${sk2()}/>`};
HAIR.hood=c=>`<path fill-rule="evenodd" d="M-7,-84Q-15,-92 -13,-103Q-10,-115 2,-115Q13,-114 13,-101Q13,-90 8,-84Q0,-80 -7,-84ZM-3.500,-99Q-3.500,-90 3,-89Q9.500,-90 9.500,-99Q9.500,-107 3.500,-107Q-3,-107 -3.500,-99Z" fill="${c}" ${sk2()}/><path d="M-2.500,-100.500H9.300V-97.500Q7.500,-95 5,-97.500H3Q0,-95 -2.500,-97.500Z" fill="${INK}"/>`;
const head=o=>`<path d="M-4,-90H4V-82Q0,-79 -4,-82Z" fill="${o.skin}" ${sk2()}/><path d="M-3.300,-88H3.400V-86Q0,-84 -3.300,-86Z" fill="${INK}" opacity=".18"/>
 <path d="M-8,-100Q-8,-110 1,-110Q9.500,-110 9.500,-100Q9.500,-88 2.500,-87.500Q-8,-88 -8,-100Z" fill="${o.skin}" ${sk2()}/>
 ${HAIR[o.hair](o.hc)}${o.hair==="hood"?"":`<path d="M-6,-98q-3.500,-1 -3,2q.5,3 3.500,2" fill="${o.skin}" ${sk2(1.1)}/>`}
 <circle cx="1.600" cy="-98" r="1" fill="${INK}"/><circle cx="7" cy="-98" r="1" fill="${INK}"/><path d="M2,-92.500Q4.500,-90.800 6.500,-92.800" fill="none" ${sk2(1.1)}/>
 ${o.glasses?`<g fill="#fff" fill-opacity=".35" ${sk2(1.1)}><circle cx="1.300" cy="-98" r="2.900"/><circle cx="7.300" cy="-98" r="2.500"/><path d="M-1.600,-98.300L-6,-98.500" fill="none"/></g>`:''}`;
/* original anime-style character: bigger head and eyes, messy lavender hair, scarf */
const animeHead=o=>`<path d="M-4,-90H4V-82Q0,-79 -4,-82Z" fill="${o.skin}" ${sk2()}/>
 <path d="M-9,-92Q-16,-92 -20,-86Q-19,-94 -15,-98Q-20,-99 -23,-96Q-20,-107 -12,-111Q-6,-120 5,-117Q15,-116 16,-104Q17,-97 14,-91Z" fill="${o.hc2}" ${sk2()}/>
 <path d="M-9.500,-102Q-9,-112 2,-112Q12.500,-112 13,-101Q13,-92 5,-85.500Q3.500,-84.600 2,-85.500Q-9,-91 -9.500,-102Z" fill="${o.skin}" ${sk2()}/>
 <path d="M-3,-90.500l2.500,-.6M10,-91l1.500,-.5" stroke="#f08a7a" stroke-width="1.600" stroke-linecap="round"/>
 ${[[-1.200,3],[8.200,2.500]].map(([x,r])=>`<ellipse cx="${x}" cy="-96.500" rx="${r}" ry="4.300" fill="#fff"/><ellipse cx="${x+.3}" cy="-96" rx="${r-.5}" ry="3.900" fill="${o.eye}"/><ellipse cx="${x+.3}" cy="-95.600" rx="${r-1.500}" ry="2.500" fill="${INK}"/><circle cx="${x-.6}" cy="-98" r="1.050" fill="#fff"/><path d="M${x-r-.4},-98.800Q${x},-102.600 ${x+r+.2},-99.300" fill="none" ${sk2(1.6)}/>`).join('')}
 <path d="M2.800,-89.200Q4.600,-87.800 6.400,-89.400" fill="none" ${sk2(1.1)}/>
 <path d="M-11,-93Q-15,-104 -9,-111Q-14,-112 -16,-109Q-13,-118 -4,-117Q-5,-121 -9,-121Q0,-126 7,-119Q15,-119 16,-107L13.500,-100Q13,-105 10.500,-107.500Q10,-102.500 7.500,-100Q7.500,-105 5,-108Q3,-102 -1,-100Q0,-104 -1,-106Q-6,-102 -7,-96Q-8,-92 -9.500,-89Q-10.500,-91 -11,-93Z" fill="${o.hc}" ${sk2()}/><path d="M-6,-113Q-1,-117 5,-115" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" opacity=".75"/>
 <path d="M-9,-84Q-18,-80 -21,-70Q-25,-69 -27,-72Q-23,-84 -10,-87Z" fill="${o.scarf2}" ${sk2()}/><path d="M-9.500,-86Q0,-79 10,-86Q12,-82 9.500,-79Q0,-73.500 -10,-79Q-12,-83 -9.500,-86Z" fill="${o.scarf}" ${sk2()}/>`;
const adult=o=>`<g transform="scale(.94)"><ellipse cx="1" cy="0" rx="17" ry="7" fill="${INK}" opacity=".14"/>
 <path d="M3,-6H11L17,-2.500Q18,1 15,1H4Z" fill="${o.shoe||'#fff'}" ${sk2()}/><path d="M0,-50H11Q12.500,-28 11,-4H3.500Q4,-26 0,-42Z" fill="${o.legs2}" ${sk2()}/>
 <path d="M-9,-3H-1L5,.5Q6,4 3,4H-8Q-10,4 -9,-3Z" fill="${o.shoe||'#fff'}" ${sk2()}/><path d="M-11,-51H4Q3,-26 0,-1H-8.500Q-10.500,-26 -11,-51Z" fill="${o.legs}" ${sk2()}/>
 ${limb('M9,-78Q16,-70 14.500,-62L9,-64',o.top2,6.5)}
 <path d="M-5,-85Q-13,-83.500 -13.500,-75L-12,-47Q0,-42.500 12,-47L13,-75Q12.500,-83.500 6,-85Q0,-81 -5,-85Z" fill="${o.top}" ${sk2()}/>
 ${o.open?`<path d="M-3,-84Q0,-81.500 5,-84L7,-46Q3,-44.800 -1,-45Z" fill="${o.open}" ${sk2(1.1)}/>`:`<path d="M-5.500,-85Q0,-77 6.500,-85" fill="none" ${sk2(1.1)}/><path d="M-1,-79.500V-73M3,-79.500V-74" ${sk2(1)}/>`}
 ${o.bag?`<path d="M-8,-84Q3,-66 11.500,-56" fill="none" ${sk2(4.6)}/><path d="M-8,-84Q3,-66 11.500,-56" fill="none" stroke="${o.bag}" stroke-width="2.400"/>`:''}
 ${o.anime?animeHead(o):head(o)}
 <g transform="rotate(14 8 -69)"><rect x="4.500" y="-76.500" width="8" height="13.500" rx="1.600" fill="${INK}"/><rect x="5.700" y="-75" width="5.600" height="10.500" rx=".6" fill="#8fd0ff"/></g>
 ${limb('M-9.500,-77Q-14,-68 -11.500,-61L4,-65.500',o.top2,6.8)}<circle cx="6.500" cy="-66.500" r="3.300" fill="${o.skin}" ${sk2(1.1)}/></g>`;
const P1={skin:'#eebd95',hair:'short',hc:'#2b2331',top:'#ff8f5a',top2:'#ee7b44',legs:'#33456f',legs2:'#283759'};
const P2={skin:'#f3cbab',hair:'long',hc:'#5a3524',top:'#3fbf97',top2:'#32a883',legs:'#e9eefa',legs2:'#cbd6ee',bag:'#ffd166',shoe:'#ff8f5a'};
const P3={skin:'#9c6242',hair:'curly',hc:'#221a22',top:'#2f6bff',top2:'#2458d8',open:'#fff',legs:'#4a5272',legs2:'#3b4260',glasses:1};
const P4={skin:'#d99f74',hair:'bun',hc:'#1f1a26',top:'#7a5cf0',top2:'#694bdc',open:'#fff3df',legs:'#33456f',legs2:'#283759',glasses:1};
const P5={skin:'#eebd95',hair:'hood',hc:'#56607a',top:'#56607a',top2:'#434c64',legs:'#2a3350',legs2:'#1f2640',shoe:'#c5cfe2'};
const P6={anime:1,skin:'#f9d9c0',hc:'#b39bff',hc2:'#8a70e0',eye:'#ffb020',top:'#26345c',top2:'#1c2747',open:'#e9eefa',legs:'#56607a',legs2:'#434c64',shoe:'#ff5f7a',scarf:'#ff5f7a',scarf2:'#e04762'};
const PEOPLE=[P1,P2,P3,P4,P6];
A.stranger=()=>adult(P5);


/* ---- more pieces ---- */
A.shop=()=>box(-28,-24,0,56,48,40,['#dfe7f5','#fff3df','#e8d3ae'])+onL(-28,24,40,re(5,15,20,16,'#8fd0ff',1,`stroke="${INK}" stroke-width="1.2"`)+re(33,13,15,26,'#34508f',1,`stroke="${INK}" stroke-width="1.2"`)+`<circle cx="44" cy="27" r="1.500" fill="#ffd166"/>`)+onR(28,24,40,re(9,15,30,14,'#8fd0ff',1,`stroke="${INK}" stroke-width="1.2"`))+[0,1,2,3,4,5,6].map(i=>poly([[-32+i*9.2,24,42],[-22.8+i*9.2,24,42],[-22.8+i*9.2,36,30],[-32+i*9.2,36,30]],i%2?'#fff':'#ff5f7a',INK,1.1)).join('')+box(-14,-6,40,28,5,12,['#ffe19a','#ffc93f','#e0a41f']);
A.wifi=()=>box(-26,-16,0,52,32,9,['#4a5a86','#26345c','#1c2747'])+onL(-26,16,9,[0,1,2].map(i=>`<circle cx="${8+i*7}" cy="4.500" r="1.900" fill="#5fe3a1"/>`).join(''))+`<g stroke="${INK}" stroke-width="5" stroke-linecap="round"><path d="M-16,-14V-46M16,-14V-46"/></g><g stroke="#6f8fd8" stroke-width="2.200" stroke-linecap="round"><path d="M-16,-14V-46M16,-14V-46"/></g><g stroke="#2f6bff" stroke-width="3.200" fill="none" stroke-linecap="round"><path d="M-6,-46q6,-6 12,0M-12,-54q12,-11 24,0M-18,-62q18,-16 36,0"/></g>`;
A.shield=()=>`<g transform="translate(0 -44)"><path d="M4,-37Q20,-27 32,-27Q34,16 4,41Q-24,18 -22,-27Q-8,-28 4,-37Z" fill="#1f4fd1" stroke="${INK}" stroke-width="1.500" stroke-linejoin="round"/><path d="M0,-39Q15,-29 27,-29Q30,14 0,39Q-30,14 -27,-29Q-15,-29 0,-39Z" fill="#6b98ff" stroke="${INK}" stroke-width="1.500" stroke-linejoin="round"/><path d="M0,-39Q15,-29 27,-29Q30,14 0,39Z" fill="#2f6bff"/><path d="M-12,-1L-3,9L14,-13" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
A.alarm=()=>cyl(0,20,16,'#dfe7f5','#98a7c4')+`<path d="M-15,-20V-38Q-15,-54 0,-54Q15,-54 15,-38V-20Q0,-11 -15,-20Z" fill="#ff5f7a" stroke="${INK}" stroke-width="1.500"/><path d="M4,-53.500Q15,-52 15,-38V-20Q10,-17 4,-16Z" fill="#e04762"/><path d="M-9,-26V-38Q-8,-46 -3,-47" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="M-24,-52l-8,-6M24,-52l8,-6M0,-64v-9M-25,-38h-9M25,-38h9" stroke="#ff5f7a" stroke-width="3" stroke-linecap="round"/>`;
A.none=()=>'';
/* how tall each piece is, so a speech bubble sits just above it */
const TALL={person:122,stranger:120,server:108,database:94,cache:54,cloud:66,bank:88,shop:78,tower:110,wifi:74,lock:78,key:62,laptop:62,phone:82,shield:88,alarm:80,queue:60,signpost:96};

/* ---- things that travel ---- */
const envelope=(body,line)=>`<rect x="-14" y="-11" width="28" height="20" rx="3" fill="${body}" stroke="${INK}" stroke-width="1.500"/><path d="M-13,-9L0,2L13,-9" fill="none" stroke="${line}" stroke-width="2" stroke-linejoin="round"/>`;
const MOVES={'':[envelope('#fff','#2f6bff')],'*':[parcel(0,0,2,1.1)],
 '#':[envelope('#c9f2dc','#2b9474')+`<g transform="translate(9 5)"><path d="M-3.500,-3V-6A3.500,3.500 0 0 1 3.500,-6V-3" fill="none" stroke="${INK}" stroke-width="2"/><rect x="-6" y="-3.500" width="12" height="9.500" rx="2" fill="#ffc93f" stroke="${INK}" stroke-width="1.400"/></g>`],
 '!':[envelope('#ffb3bd','#c4363b')+`<g transform="translate(9 -9)"><circle r="6.500" fill="#e5484d" stroke="${INK}" stroke-width="1.300"/><path d="M0,-3.500V.5M0,3V3.100" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>`,1]};
MOVES['?']=[MOVES[''][0],1];MOVES['%']=[MOVES['#'][0],1];
const MARK={ok:['#2e9e6b','M-5,0L-1.500,4L5.500,-4'],no:['#e5484d','M-4,-4L4,4M4,-4L-4,4'],lock:['#2f6bff','M-4,-.5H4V5H-4ZM-2.500,-.5V-3A2.500,2.500 0 0 1 2.500,-3V-.5']};
const SPOT={nw:[0,0],ne:[2,0],c:[1,1],sw:[0,2],se:[2,2]};
const textW=document.createElement('canvas').getContext('2d');
const safe=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* Draw one step of a lesson. nodes = {id:[label,piece,spot,first step,red road?]}, st = {f,say,hot,bad,mark,as}.
   A spot is a name or [column,row]. roads = ['a>b', …]; without it every spot joins the middle one.
   room = the height to fill; without it the picture takes the height it needs.
   Returns a function that stops the movement. */
function renderScene(svg,W,nodes,step,st,cast,still,roads,room){
 const ph=W<600,fs=ph?13:15,vis=Object.entries(nodes).filter(([,n])=>(n[3]||0)<=step).map(([id,n])=>{const as=(st.as||{})[id]||[];return{id,label:as[0]||n[0],art:as[1]||n[1],spot:n[2],tap:n[4]}});
 const all=Object.values(nodes).map(n=>({p:SPOT[n[2]]||n[2],t:TALL[n[1]]||90}));let cs=Math.max(...all.map(n=>n.p[0])),rs=Math.max(...all.map(n=>n.p[1]));
 const flip=ph&&cs>rs&&!room;if(flip)[cs,rs]=[rs,cs];const pos=p=>flip?[p[1],p[0]]:p;
 let dx=Math.min(ph?170:275,(W-(ph?124:200))/cs),near=ph?Math.min(2,...all.flatMap((a,i)=>all.slice(i+1).filter(b=>pos(a.p)[0]===pos(b.p)[0]).map(b=>Math.abs(pos(a.p)[1]-pos(b.p)[1])))):2,dy=ph?Math.max(104,182/near):Math.min(dx*.577,320/rs),k=ph?Math.min(.8,dx/110):Math.min(1.12,W/640,dx/165);
 let topY,H;const fit=()=>{topY=Math.max(...all.map(n=>n.t*k+(ph?46:52)-pos(n.p)[1]*dy));H=Math.round(topY+rs*dy+50*k+42)};fit();
 if(room){for(let i=0;i<30&&H>room;i++){dx*=.985;dy*=.985;k*=.96;fit()}while(H<room-4&&dy<122&&dy<dx*.95){dy+=2;fit()}if(H>room)H=room;if(H<room){topY+=(room-H)/2;H=room}}
 const x0=(W-cs*dx)/2;
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.style.height=H+'px';
 const by=Object.fromEntries(vis.map(v=>[v.id,v])),at=v=>{const[c,r]=pos(SPOT[v.spot]||v.spot);return[x0+c*dx,topY+r*dy]};
 const has=(s,id)=>(s||'').split(' ').includes(id),mid=vis.find(v=>v.spot==='c');
 let o=`<defs>${[['sb','#2f6bff'],['sr','#e5484d']].map(([i,c])=>`<marker id="${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1L9,5L1,9z" fill="${c}"/></marker>`).join('')}</defs>`;
 const m=dy/dx;let g='';for(let q=-Math.ceil(W*m);q<H+W*m;q+=ph?26:36)g+=`M0,${q}L${W},${q+W*m}M0,${q}L${W},${q-W*m}`;
 o+=`<path d="${g}" stroke="#d3e0fb" fill="none"/>`;
 const joins=roads?roads.map(r=>r.split('>')).filter(([a,b])=>by[a]&&by[b]).map(([a,b])=>[by[a],by[b]]):mid?vis.filter(v=>v!==mid).map(v=>[v,mid]):[];
 joins.forEach(([v,w])=>{const[x1,y1]=at(v),[x2,y2]=at(w),d=`M${x1},${y1}L${x2},${y2}`;o+=v.tap?`<path d="${d}" stroke="#f3a3aa" stroke-width="${4*k}" stroke-dasharray="${9*k} ${8*k}"/>`:`<path d="${d}" stroke="#b9cdf6" stroke-width="${22*k}"/>`});
 joins.forEach(([v,w])=>{const[x1,y1]=at(v),[x2,y2]=at(w);if(!v.tap)o+=`<path d="M${x1},${y1}L${x2},${y2}" stroke="#fff" stroke-width="${18*k}"/>`});
 const flows=(st.f||'').split(' ').filter(Boolean).map(f=>{const kind=/[a-z0-9]$/i.test(f)?'':f.slice(-1),[a,b]=(kind?f.slice(0,-1):f).split('>'),[x1,y1]=at(by[a]),[x2,y2]=at(by[b]),X=x2-x1,Y=y2-y1,n=Math.hypot(X,Y),c=Math.min(.36,58*k/n),ox=-Y/n*4.5*k,oy=X/n*4.5*k;return{kind,c:[x1+X*c+ox,y1+Y*c+oy,x2-X*c+ox,y2-Y*c+oy]}});
 flows.forEach(({c,kind})=>{const r=MOVES[kind][1];o+=`<path d="M${c[0]},${c[1]}L${c[2]},${c[3]}" stroke="${r?'#e5484d':'#2f6bff'}" stroke-width="2.500" marker-end="url(#${r?'sr':'sb'})"/>`});
 let top='',who=0;const faces={};Object.keys(nodes).forEach(id=>{if(nodes[id][1]==='person')faces[id]=cast[who++%cast.length]});
 const pill=(t,x,yy,f,ink,line,tail)=>{textW.font=`600 ${fs}px Inter,system-ui,sans-serif`;const w=textW.measureText(t).width+22,X=Math.max(w/2+5,Math.min(W-w/2-5,x)),hh=fs+13;
  return`<g>${tail?`<path d="M${x-7},${yy+hh/2-1.5}L${x},${yy+hh/2+8}L${x+7},${yy+hh/2-1.5}" fill="${f}" stroke="${line}" stroke-width="1.500"/>`:''}<rect x="${X-w/2}" y="${yy-hh/2}" width="${w}" height="${hh}" rx="${tail?9:hh/2}" fill="${f}" stroke="${line}" stroke-width="1.500"/>${tail?`<path d="M${x-6},${yy+hh/2}H${x+6}" stroke="${f}" stroke-width="3"/>`:''}<text x="${X}" y="${yy+1}" text-anchor="middle" dominant-baseline="middle" font-family="Inter,system-ui,sans-serif" font-size="${fs}" font-weight="600" fill="${ink}">${safe(t)}</text></g>`};
 vis.sort((p,q)=>at(p)[1]-at(q)[1]).forEach(v=>{const[x,y]=at(v),b=has(st.bad,v.id),h=has(st.hot,v.id),tile=b?['#ffc9cc','#e5484d','#c4363b']:h?['#bcd2ff','#2f6bff','#1f4fd1']:['#fff','#c6d6f7','#b0c5f0'];
  o+=`<g transform="translate(${x} ${y}) scale(${k})">${box(-41,-41,-7,82,82,7,tile)}${v.art==='person'?adult(faces[v.id]):A[v.art]()}</g>`;
  const mk=(st.mark||{})[v.id];if(mk)top+=`<g transform="translate(${x+44*k} ${y-30*k}) scale(${ph?1.05:1.25})"><circle r="11" fill="${MARK[mk][0]}" stroke="#fff" stroke-width="2"/><path d="${MARK[mk][1]}" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  top+=pill(v.label,x,y+50*k+(ph?12:14),b?'#e5484d':h?'#2f6bff':INK,'#fff','#fff');
  const say=(st.say||{})[v.id];if(say)top+=pill(say,x,y-(TALL[v.art]||90)*k-(ph?16:20),'#fff',INK,INK,1);
 });
 svg.innerHTML=o+'<g class="mv"></g>'+top;
 const mv=svg.querySelector('.mv'),timers=[],one=({kind,c},t)=>{const e=document.createElementNS('http://www.w3.org/2000/svg','g');e.innerHTML=`<g transform="scale(${k*.95})">${MOVES[kind][0]}</g>`;const p=q=>`translate(${c[0]+(c[2]-c[0])*q}px,${c[1]+(c[3]-c[1])*q}px)`;e.style.transform=p(t);mv.appendChild(e);return[e,p]};
 if(still)flows.forEach(f=>one(f,.5));
 else if(flows.length){const T=1050,run=()=>{flows.forEach((f,i)=>timers.push(setTimeout(()=>{const[e,p]=one(f,0);e.animate([{transform:p(0)},{transform:p(1)}],{duration:T,easing:'ease-in-out',fill:'forwards'});timers.push(setTimeout(()=>e.remove(),T+60))},i*(T+80))));timers.push(setTimeout(run,flows.length*(T+80)+900))};run()}
 return()=>timers.forEach(clearTimeout);
}
/* a new line-up for each lesson; the lead is never the same person twice in a row */
function newCast(){let last=-1;try{last=+(localStorage.getItem('sn-face')??-1)}catch(e){}
 const a=PEOPLE.map((p,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 if(a[0]===last)a.push(a.shift());try{localStorage.setItem('sn-face',a[0])}catch(e){}return a.map(i=>PEOPLE[i])}

/* ---- pieces for System Design and Databases ---- */
A.cachefull=()=>A.cache(1);A.ana=()=>adult(P2);A.ben=()=>adult(P1);
A.service=()=>box(-24,-24,0,48,48,40,['#d8f5ea','#8fdcc0','#5fbf9f'])+onL(-24,24,40,re(6,7,36,26,'#fff',3,`stroke="${INK}" stroke-width="1.2"`)+re(6,7,36,7,'#2b9474',3)+re(11,19,16,3.5,'#8fdcc0',1.5)+re(11,25,25,3.5,'#d8f5ea',1.5))+onR(24,24,40,[0,1,2].map(i=>re(12,12+i*7,24,3,'#2b9474',1.5)).join(''));
A.gear=()=>{const t=[0,45,90,135,180,225,270,315].map(a=>`<rect x="-5" y="-25" width="10" height="12" rx="1.500" transform="rotate(${a})"/>`).join(''),g=(f,x)=>`<g transform="translate(${x} -40)" fill="${f}" stroke="${INK}" stroke-width="1.500">${t}<circle r="18"/></g>`;return box(-24,-14,0,48,28,12,['#dfe7f5','#b3c0d8','#98a7c4'])+g('#e0a41f',5)+g('#ffc93f',0)+`<g transform="translate(0 -40)"><circle r="17.300" fill="#ffc93f"/><circle r="7" fill="#fff3df" stroke="${INK}" stroke-width="1.500"/></g>`};
A.book=()=>box(-26,-20,0,52,40,5,['#1f4fd1','#1f4fd1','#163a9c'])+box(-24,-18,5,50,36,12,['#fff','#eef2fa','#d5deef'])+box(-26,-20,17,52,40,5,['#4d82ff','#2f6bff','#1f4fd1'])+onT(-26,-20,22,re(9,9,34,9,'#fff',2)+re(9,23,22,4,'#a9c5ff',2));
A.globe=()=>cyl(0,15,7,'#dfe7f5','#98a7c4')+`<g transform="translate(0 -40)"><circle r="27" fill="#8fd0ff" stroke="${INK}" stroke-width="1.500"/><path d="M-20,-10Q-14,-22 -4,-20Q2,-14 -5,-9Q-10,-2 -17,-3ZM4,2Q14,-3 20,3Q18,14 9,18Q3,12 4,2ZM8,-20Q16,-16 19,-9L11,-10Z" fill="#3fbf97"/><path d="M0,-27Q-15,0 0,27M0,-27Q15,0 0,27M-27,0H27" fill="none" stroke="${INK}" stroke-width="1" opacity=".45"/><path d="M-17,-13Q-12,-20 -5,-22" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>`;
A.doc=()=>box(-22,-4,0,44,8,62,['#c98f4a','#e3ad69','#b97f3c'])+onL(-22,4,62,re(4,7,36,50,'#fff',2,`stroke="${INK}" stroke-width="1"`)+re(14,2,16,8,'#8d9bbb',2,`stroke="${INK}" stroke-width="1.2"`)+[0,1,2,3].map(i=>re(9,17+i*9,5,5,i<2?'#3fbf97':'#c6d6f7',1)+re(17,18+i*9,18,3,'#a9b8d6',1.5)).join(''));
A.drive=()=>[0,1].map(i=>box(-27,-22,i*24,54,44,20,['#dfe7f5','#b3c0d8','#8d9bbb'])+onL(-27,22,i*24+20,re(6,6,28,8,'#56607a',2)+`<circle cx="44" cy="10" r="2.800" fill="#5fe3a1" stroke="${INK}" stroke-width=".8"/>`)).join('');
A.sheet=()=>box(-29,-4,0,58,8,58,['#dfe7f5','#fff','#b3c0d8'])+onL(-29,4,58,re(3,4,52,11,'#2f6bff',1.5)+[0,1,2,3].map(r=>[0,1,2].map(c=>re(4+c*17.5,19+r*9.5,15,6.5,r===1?'#bcd2ff':'#e8eefb',1)).join('')).join(''));
A.chart=()=>box(-30,-4,0,60,8,56,['#dfe7f5','#fff','#b3c0d8'])+onL(-30,4,56,[[7,16,'#8fdcc0'],[19,25,'#ffd166'],[31,20,'#ff8f5a'],[43,36,'#2f6bff']].map(([x,h,c])=>re(x,48-h,9,h,c,1.5,`stroke="${INK}" stroke-width="1"`)).join('')+re(5,48,50,2,INK,1));
A.parcels=()=>parcel(-14,14,0,1.35)+parcel(14,14,0,1.35)+parcel(0,0,19,1.35);
Object.assign(TALL,{cachefull:72,ana:118,ben:118,service:76,gear:76,book:56,globe:78,doc:82,drive:78,sheet:80,chart:80,parcels:66});
