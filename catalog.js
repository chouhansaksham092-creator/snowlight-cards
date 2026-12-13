// Products, prices (INR) and categories. Used by the browser AND the payment functions,
// so this is the only place you change a price or add a card.
(function (root) {
const lights = p => p.map(([x,y],i)=>`<circle class="light" cx="${x}" cy="${y}" r="6" fill="${['#ff4d5e','#ffd166','#5ec8ff','#fff'][i%4]}"/>`).join('');
const star = (x,y,r) => `<path class="twinkle" fill="#ffd166" d="M${x} ${y-r}l${r*.3} ${r*.68} ${r*.72} ${r*.1}-${r*.53} ${r*.5} ${r*.14} ${r*.72}-${r*.63}-${r*.36}-${r*.63} ${r*.36} ${r*.14}-${r*.72}-${r*.53}-${r*.5} ${r*.72}-${r*.1}z"/>`;
const bed = '<ellipse cx="150" cy="276" rx="140" ry="18" fill="#e8f0ff"/>';
const stars = [[40,50,11],[258,74,9],[62,128,6],[236,30,7]].map(a=>star(...a)).join('');
const flake = (x,y,r,c='#fff') => `<g transform="translate(${x} ${y})" stroke="${c}" stroke-width="${Math.max(2,r/12)}" stroke-linecap="round" fill="none">${[0,60,120,180,240,300].map(a=>`<path transform="rotate(${a})" d="M0 0V-${r}M0 -${r*.6}l${r*.2} -${r*.2}M0 -${r*.6}l-${r*.2} -${r*.2}"/>`).join('')}</g>`;

const PRODUCTS = [
{id:'classic',name:'Classic Christmas Tree',price:29,a:'#0b1738',b:'#1d3466',desc:'A lit, decorated tree with a golden star and two gifts.',
 art:bed+'<rect x="135" y="232" width="30" height="40" fill="#7a4a2b"/><path fill="#1f7a4d" d="M150 96 252 246Q150 268 48 246Z"/><path fill="#2a9660" d="M150 60 231 184Q150 204 69 184Z"/><path fill="#1f7a4d" d="M150 30 209 122Q150 138 91 122Z"/><path fill="none" stroke="#ffd166" stroke-width="3" d="M112 110Q150 130 188 104M92 170Q150 196 208 158M70 226Q150 260 232 220"/>'+lights([[128,112],[152,120],[176,110],[108,172],[136,185],[166,185],[193,168],[90,231],[122,244],[154,247],[186,241],[214,229],[150,80]])+star(150,26,22)+'<g stroke="#ffd166" stroke-width="3"><path fill="#c22740" d="M55 248h34v28H55z"/><path d="M72 248v28"/><path fill="#3b6fd4" d="M208 244h40v32h-40z"/><path d="M228 244v32"/></g>'},
{id:'snowfall',name:'Snowfall Wonderland',price:39,a:'#12315c',b:'#3d6ea8',desc:'A cheerful snowman in a red scarf among drifting snowflakes.',
 art:flake(45,60,24)+flake(255,90,18)+flake(65,170,13)+flake(245,190,22)+flake(225,28,12)+bed+'<g fill="#fff"><circle cx="150" cy="220" r="58"/><circle cx="150" cy="140" r="43"/><circle cx="150" cy="78" r="31"/></g><path stroke="#7a4a2b" stroke-width="6" stroke-linecap="round" d="M110 140 56 108M190 140l54-32"/><path fill="#c22740" d="M117 100h66v16h-66zM168 112h17v48h-17z"/><path fill="#111" d="M117 48h66v9h-66zM129 12h42v38h-42z"/><g fill="#111"><circle cx="139" cy="72" r="4"/><circle cx="161" cy="72" r="4"/><circle cx="150" cy="135" r="4"/><circle cx="150" cy="155" r="4"/></g><path fill="#ff8a2a" d="M150 80 182 87 150 92Z"/>'},
{id:'golden',name:'Golden Christmas',price:49,a:'#1c1405',b:'#5a4310',desc:'Three shining ornaments on golden ribbons.',
 art:stars+'<path stroke="#f2c66d" stroke-width="2" d="M80 0v120M150 0v155M222 0v90"/><g stroke="#ffe3a3" stroke-width="3"><circle cx="80" cy="160" r="40" fill="#b8862b"/><circle cx="150" cy="210" r="55" fill="#e0a93b"/><circle cx="222" cy="125" r="35" fill="#f2c66d"/></g><path fill="none" stroke="#fff8" stroke-width="6" stroke-linecap="round" d="M57 148q5-14 19-18M118 196q7-20 27-26M203 115q5-11 16-15"/>'+lights([[123,215],[141,222],[159,222],[177,215]])},
{id:'santa',name:'Santa Claus',price:49,a:'#0d2342',b:'#1f7a4d',desc:'A jolly Santa with a fluffy beard and red hat.',
 art:stars+'<circle cx="150" cy="150" r="66" fill="#f7c7a3"/><path fill="#fff" d="M84 150q-20 60 14 90 18 34 52 40 34-6 52-40 34-30 14-90-30 40-66 22-36 18-66-22z"/><path fill="#c22740" d="M84 112Q110 22 190 38q42 14 46 70l-22 6q-6-30-22-36l26 38z"/><rect x="74" y="102" width="152" height="26" rx="13" fill="#fff"/><circle cx="228" cy="114" r="17" fill="#fff"/><g fill="#222"><circle cx="126" cy="152" r="6"/><circle cx="174" cy="152" r="6"/></g><circle cx="150" cy="174" r="14" fill="#e8928a"/><path fill="#fff" stroke="#dbe4f5" d="M150 190q-18-12-48 6 26 22 48 4 22 18 48-4-30-18-48-6z"/><path fill="none" stroke="#a63b3b" stroke-width="5" stroke-linecap="round" d="M136 214q14 12 28 0"/>'},
{id:'reindeer',name:'Cute Reindeer',price:39,a:'#14213f',b:'#4a2c63',desc:'A sweet reindeer with a glowing red nose.',
 art:stars+bed+'<path fill="none" stroke="#c99a62" stroke-width="10" stroke-linecap="round" d="M110 108Q70 80 78 30M90 76 52 62M82 54l24-22M190 108q40-28 32-78M210 76l38-14M218 54l-24-22"/><g fill="#a66b3f"><ellipse cx="72" cy="140" rx="36" ry="17" transform="rotate(20 72 140)"/><ellipse cx="228" cy="140" rx="36" ry="17" transform="rotate(-20 228 140)"/><ellipse cx="150" cy="168" rx="72" ry="84"/></g><ellipse cx="150" cy="213" rx="50" ry="37" fill="#e6c29a"/><g fill="#1b1210"><circle cx="122" cy="154" r="11"/><circle cx="178" cy="154" r="11"/></g><g fill="#fff"><circle cx="126" cy="150" r="4"/><circle cx="182" cy="150" r="4"/></g><circle class="twinkle" cx="150" cy="200" r="19" fill="#ff3b4e"/><path fill="none" stroke="#5a3320" stroke-width="4" stroke-linecap="round" d="M132 231q18 14 36 0"/>'},
{id:'luxury',name:'Luxury Red & Gold',price:79,a:'#3a0712',b:'#8c1530',desc:'An elegant gift box tied with a rich golden bow.',
 art:stars+'<rect x="14" y="14" width="272" height="272" rx="8" fill="none" stroke="#f2c66d" stroke-width="2"/><ellipse cx="150" cy="262" rx="104" ry="11" fill="#0006"/><path fill="#c22740" stroke="#f2c66d" stroke-width="4" d="M72 146h156v112H72zM60 112h180v38H60z"/><path fill="#f2c66d" d="M135 112h30v146h-30z"/><path fill="#ffe3a3" stroke="#b8862b" stroke-width="3" d="M150 112C100 118 60 72 92 54s56 30 58 58c2-28 26-76 58-58s-8 64-58 58z"/>'+lights([[96,200],[204,200]])+star(150,34,15)},
{id:'frozen',name:'Frozen Blue',price:49,a:'#062a4a',b:'#2b86b8',desc:'A crystal snowflake on an icy blue night.',
 art:flake(150,140,100,'#e6f7ff')+flake(48,52,24,'#bfe9ff')+flake(252,60,18,'#bfe9ff')+flake(50,234,20,'#bfe9ff')+flake(250,230,28,'#bfe9ff')+'<circle cx="150" cy="140" r="15" fill="#fff" class="twinkle"/>'},
{id:'lights',name:'Christmas Night Lights',price:59,a:'#07102b',b:'#283b78',desc:'A warm cabin strung with coloured lights under the moon.',
 art:stars+'<circle cx="244" cy="58" r="24" fill="#fff4cf"/><path fill="none" stroke="#31563f" stroke-width="3" d="M0 40Q75 90 150 40T300 40"/>'+lights([[25,54],[55,64],[85,62],[115,52],[185,52],[215,62]])+bed+'<path fill="#1f7a4d" d="M52 130 88 262H16ZM258 150l34 112h-68z"/><path fill="#8a4f32" d="M82 164h136v108H82z"/><path fill="#fff" d="M64 170 150 92l86 78-10 12-76-68-76 68z"/><path fill="#c22740" d="M150 114 224 180H76z"/><path fill="#ffd166" class="light" d="M98 196h32v32H98zM170 196h32v32h-32z"/><path fill="#4a2717" d="M136 220h28v52h-28z"/>'+lights([[92,180],[112,180],[132,180],[168,180],[188,180],[208,180]])},
{id:'star',name:'Guiding Star',price:39,a:'#050a1f',b:'#1b2c66',desc:'A bright star shining over quiet hills.',
 art:stars+star(100,40,6)+star(200,130,8)+star(52,190,7)+star(262,170,6)+'<path fill="#ffe3a355" d="M144 90 70 250h160L156 90Z"/>'+star(150,80,52)+'<path fill="#1f7a4d" d="M0 250Q80 190 170 245T300 225V300H0Z"/><path fill="#e8f0ff" d="M0 275Q100 235 190 272T300 262V300H0Z"/>'},
{id:'wreath',name:'Holly Wreath',price:39,a:'#0c2b24',b:'#17513b',desc:'A green wreath with bright lights and a red bow.',
 art:stars+'<circle cx="150" cy="150" r="88" fill="none" stroke="#1f7a4d" stroke-width="46"/><circle cx="150" cy="150" r="88" fill="none" stroke="#35a870" stroke-width="30" stroke-dasharray="20 14"/>'+lights([[150,62],[212,88],[238,150],[212,212],[88,212],[62,150],[88,88]])+'<path fill="#c22740" stroke="#ffd166" stroke-width="2" d="M150 232 96 208v48zM150 232l54-24v48zM140 240l-18 52 22-10 10-42zM160 240l18 52-22-10-10-42z"/><circle cx="150" cy="232" r="13" fill="#c22740" stroke="#ffd166" stroke-width="2"/>'}
].map(p => ({cat:'christmas', ...p}));

// To open a new category: set live:true and add products above with cat:'birthday' etc.
// Change the card heading per product with `heading`.
const CATEGORIES = [
 {id:'christmas',name:'Christmas Cards',live:true},
 {id:'birthday',name:'Birthday Cards'},{id:'anniversary',name:'Anniversary Cards'},
 {id:'new-year',name:'New Year Cards'},{id:'valentine',name:'Valentine’s Day Cards'},
 {id:'wedding',name:'Wedding Invitations'},{id:'festival',name:'Other Festival Cards'}
];
const MESSAGES = [
 'May your Christmas be filled with joy, love and sweet cake. Wishing you a wonderful New Year!',
 'Wishing you peace, warmth and happy moments with the people you love.',
 'Thank you for being part of my year. Have a bright and merry Christmas!'
];
const api = {PRODUCTS, CATEGORIES, MESSAGES, find: id => PRODUCTS.find(p => p.id === id)};
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CATALOG = api;
})(this);
