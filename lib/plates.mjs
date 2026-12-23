// The journal's own illustrations: one scene for the front page and one for each subject.
// Every gradient gets a fresh id, because the same plate can appear several times on a page.
let n = 0;
const wrap = (w, h, body, alt) => `<svg class="plate" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" ${alt ? `role="img" aria-label="${alt}"` : 'aria-hidden="true"'}>${body}</svg>`;
const grad = (id, a, b, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;

function leaf(x, y, len, rot, dark, light) {
  const w = len * .24;
  return `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0C${w * 1.5} ${-len * .3} ${w} ${-len * .8} 0 ${-len}C${-w} ${-len * .8} ${-w * 1.5} ${-len * .3} 0 0Z" fill="${dark}"/><path d="M0 0C${-w * 1.5} ${-len * .3} ${-w} ${-len * .8} 0 ${-len}Z" fill="${light}"/></g>`;
}

const scenes = {
  hero() {
    const s = `h${++n}`;
    const panes = 'M250 640V270A190 190 0 0 1 630 270V640Z';
    return wrap(1000, 1000, `<defs>${grad(s + 'w', '#7d3047', '#5a1d30')}${grad(s + 's', '#f7e3bd', '#e9b987')}${grad(s + 't', '#c79f5f', '#9d7740')}${grad(s + 'v', '#f3e6d2', '#cdb08a', 1, 0)}<clipPath id="${s}c"><path d="${panes}"/></clipPath></defs>
<path fill="url(#${s}w)" d="M0 0H1000V1000H0z"/>
<path d="M690 330L1000 440V800L690 720Z" fill="#94495a" opacity=".55"/><path d="M836 383V758" stroke="#6b2439" stroke-width="12" opacity=".7"/><path d="M690 520L1000 612" stroke="#6b2439" stroke-width="11" opacity=".7"/>
<path d="M226 664V270A214 214 0 0 1 654 270V664Z" fill="#4a1626"/>
<g clip-path="url(#${s}c)"><path fill="url(#${s}s)" d="M230 60H650V660H230z"/><circle cx="520" cy="300" r="58" fill="#fff6e0"/>
<path d="M230 470C320 410 390 430 460 455S590 430 650 400V660H230Z" fill="#d79c7c"/><path d="M230 530C310 480 420 520 500 505S610 480 650 490V660H230Z" fill="#b06b62"/><path d="M230 590C330 545 420 580 520 566S620 556 650 560V660H230Z" fill="#8a4252"/>
<path d="M440 60V660M230 270H650M230 456H650" stroke="#f0dfc3" stroke-width="13"/><path d="M448 60V660M230 278H650M230 464H650" stroke="#c9a57c" stroke-width="3"/></g>
<path d="${panes}" fill="none" stroke="#f0dfc3" stroke-width="15"/><path d="M208 650H672V682H208Z" fill="#f0dfc3"/><path d="M208 674H672V688H208Z" fill="#b98f66"/>
<path d="M96 40C150 200 90 380 130 540C150 640 120 730 140 800H250C214 690 262 560 262 420C262 270 300 160 330 40Z" fill="#ecd5bd"/><path d="M160 40C200 230 150 400 178 560C190 660 170 740 184 800H214C190 660 226 520 222 400C218 260 240 150 250 40Z" fill="#d3b094"/><path d="M96 40C150 200 90 380 130 540C150 640 120 730 140 800H156C140 700 166 620 148 530C116 390 170 210 124 40Z" fill="#fbeedd"/><path d="M60 34H720" stroke="#b49356" stroke-width="13" stroke-linecap="round"/>
<path d="M0 790H1000V1000H0Z" fill="url(#${s}t)"/><path d="M0 790H1000V800H0Z" fill="#e6c78d"/>
<path d="M330 940L500 850L980 868L900 976Z" fill="#7c5a2d" opacity=".55"/>
<path d="M306 918C370 880 440 872 556 902L640 832C540 802 470 806 396 838Z" fill="#fffaf0"/><path d="M556 902C660 874 760 880 850 920L880 846C800 808 710 806 640 832Z" fill="#f1e4cd"/><path d="M306 918C370 880 440 872 556 902C660 874 760 880 850 920V936C760 896 660 890 556 918C440 888 370 896 306 934Z" fill="#70283d"/>
<path d="M372 891L452 826" stroke="#b49356" stroke-width="3"/><path d="M404 873C450 864 500 868 548 880M424 856C470 848 520 852 568 864M446 839C490 832 540 836 588 848" stroke="#bfa792" stroke-width="3" fill="none"/><path d="M610 878C670 862 740 864 812 884M630 860C690 846 750 848 824 866" stroke="#bfa792" stroke-width="3" fill="none"/>
<path d="M690 808L792 884" stroke="#292525" stroke-width="8" stroke-linecap="round"/><path d="M690 808L712 824" stroke="#b49356" stroke-width="8" stroke-linecap="round"/>
<ellipse cx="800" cy="826" rx="86" ry="15" fill="#7c5a2d" opacity=".6"/>
${leaf(772, 640, 190, -28, '#8f3b50', '#c77a78')}${leaf(778, 640, 230, 4, '#a24c5a', '#dd9a8a')}${leaf(786, 650, 180, 34, '#8f3b50', '#c06f70')}${leaf(766, 660, 130, -62, '#7b2c42', '#b0606a')}${leaf(792, 660, 120, 66, '#7b2c42', '#b0606a')}
<path d="M738 640H822C812 676 866 700 862 760C860 800 836 824 780 824S700 800 698 760C694 700 748 676 738 640Z" fill="url(#${s}v)"/><path d="M738 640H822L818 654H742Z" fill="#b89368"/>
<ellipse cx="200" cy="916" rx="104" ry="24" fill="#7c5a2d" opacity=".5"/><ellipse cx="188" cy="906" rx="92" ry="22" fill="#f5efe6"/><ellipse cx="188" cy="902" rx="66" ry="13" fill="#d9c5a8"/><path d="M130 824H246C246 880 226 904 188 904S130 880 130 824Z" fill="#fffaf0"/><path d="M204 824H246C246 880 226 904 196 904C212 880 208 850 204 824Z" fill="#e0cdb1"/><path d="M244 838C286 834 284 880 232 878" fill="none" stroke="#e0cdb1" stroke-width="10"/><ellipse cx="188" cy="824" rx="58" ry="11" fill="#5b2a22"/>`,
      'A writing table by an arched window: an open journal, a pen, a cup of coffee and a vase of leaves in evening light');
  },
  'life-and-becoming'() {
    const s = `l${++n}`;
    const stem = (d) => `<path d="${d}" fill="none" stroke="#5f6a43" stroke-width="9" stroke-linecap="round"/>`;
    return wrap(800, 600, `<defs>${grad(s, '#efd3c5', '#dfae9f')}</defs><path fill="url(#${s})" d="M0 0H800V600H0z"/><circle cx="560" cy="210" r="170" fill="#f7e5d6"/>
${stem('M210 620C214 540 196 480 206 420')}${stem('M400 620C396 500 416 400 396 300')}${stem('M590 620C606 500 570 380 590 240')}
${leaf(212, 560, 120, 48, '#4f5a37', '#76824f')}${leaf(402, 530, 170, -46, '#4f5a37', '#76824f')}${leaf(402, 580, 150, 52, '#5b663f', '#87935c')}${leaf(592, 500, 190, 50, '#4f5a37', '#76824f')}${leaf(590, 570, 180, -50, '#5b663f', '#87935c')}
<path d="M206 340C236 370 234 424 206 432C178 424 176 370 206 340Z" fill="#8a3a50"/><path d="M206 340C184 372 186 420 206 432C178 424 176 370 206 340Z" fill="#b4606c"/>
<path d="M396 176C446 206 462 270 440 306C424 326 370 326 352 306C330 270 346 206 396 176Z" fill="#70283d"/><path d="M396 176C364 220 362 290 376 319C362 316 352 306 352 306C330 270 346 206 396 176Z" fill="#a24c5f"/><path d="M396 176C420 220 424 280 412 320H380C368 280 372 220 396 176Z" fill="#8a3a50"/>
<g transform="translate(590 190)">${[0, 60, 120, 180, 240, 300].map(a => `<path transform="rotate(${a})" d="M0 0C62 -30 74 -104 0 -138C-74 -104 -62 -30 0 0Z" fill="${a % 120 ? '#a24c5f' : '#8a3a50'}"/>`).join('')}${[30, 90, 150, 210, 270, 330].map(a => `<path transform="rotate(${a})" d="M0 0C40 -20 46 -66 0 -90C-46 -66 -40 -20 0 0Z" fill="${a % 60 === 30 && a % 180 !== 30 ? '#c77a80' : '#b9646f'}"/>`).join('')}<circle r="27" fill="#b49356"/><circle r="27" cx="-6" cy="-6" fill="#d8bb7e" clip-path="circle(18px)"/></g>`,
      'Three stems of the same flower: a bud, one half open and one in full bloom');
  },
  'ideas-and-society'() {
    const s = `i${++n}`;
    const lit = { '0,1': 'read', '1,0': 'plant', '1,3': 'two', '0,3': 'cat', '2,2': 'one' };
    let w = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
      const x = 74 + c * 140, y = 34 + r * 200, k = lit[`${r},${c}`], on = !!k;
      w += `<path d="M${x - 9} ${y + 158}V${y + 46}A46 46 0 0 1 ${x + 101 } ${y + 46}V${y + 158}Z" fill="#8f6a33"/><path d="M${x} ${y + 150}V${y + 46}A46 46 0 0 1 ${x + 92} ${y + 46}V${y + 150}Z" fill="${on ? '#fbe8bf' : '#5a1d30'}"/>`;
      if (!on) w += `<path d="M${x} ${y + 150}V${y + 46}A46 46 0 0 1 ${x + 30} ${y + 4}V${y + 150}Z" fill="#7d3047"/>`;
      if (k === 'read') w += `<path d="M${x + 22} ${y + 150}C${x + 20} ${y + 104} ${x + 66} ${y + 104} ${x + 68} ${y + 150}Z" fill="#70283d"/><circle cx="${x + 46}" cy="${y + 82}" r="18" fill="#6a3b2c"/><path d="M${x + 28} ${y + 82}A18 20 0 0 1 ${x + 64} ${y + 80}C${x + 56} ${y + 70} ${x + 40} ${y + 70} ${x + 28} ${y + 82}Z" fill="#292525"/><path d="M${x + 24} ${y + 126}L${x + 46} ${y + 132}L${x + 68} ${y + 126}V${y + 146}L${x + 46} ${y + 150}L${x + 24} ${y + 146}Z" fill="#f5efe6"/><path d="M${x + 46} ${y + 132}V${y + 150}" stroke="#b49356" stroke-width="2"/>`;
      if (k === 'plant') w += leaf(x + 46, y + 126, 66, -26, '#4f5a37', '#76824f') + leaf(x + 46, y + 126, 74, 14, '#5b663f', '#87935c') + leaf(x + 46, y + 126, 50, 54, '#4f5a37', '#76824f') + `<path d="M${x + 28} ${y + 122}H${x + 64}L${x + 60} ${y + 150}H${x + 32}Z" fill="#a24c5f"/>`;
      if (k === 'two') w += `<path d="M${x} ${y + 150}C${x + 2} ${y + 112} ${x + 38} ${y + 112} ${x + 42} ${y + 150}Z" fill="#292525"/><circle cx="${x + 23}" cy="${y + 94}" r="15" fill="#8a5138"/><path d="M${x + 7} ${y + 96}A16 18 0 0 1 ${x + 38} ${y + 88}C${x + 24} ${y + 82} ${x + 14} ${y + 88} ${x + 7} ${y + 96}Z" fill="#292525"/><path d="M${x + 48} ${y + 150}C${x + 50} ${y + 108} ${x + 90} ${y + 108} ${x + 92} ${y + 150}Z" fill="#a24c5f"/><circle cx="${x + 69}" cy="${y + 88}" r="15" fill="#5b3424"/><circle cx="${x + 74}" cy="${y + 70}" r="9" fill="#292525"/><path d="M${x + 54} ${y + 86}A15 17 0 0 1 ${x + 85} ${y + 90}C${x + 78} ${y + 78} ${x + 66} ${y + 78} ${x + 54} ${y + 86}Z" fill="#292525"/>`;
      if (k === 'cat') w += `<path d="M${x + 30} ${y + 150}C${x + 24} ${y + 110} ${x + 40} ${y + 104} ${x + 46} ${y + 98}L${x + 44} ${y + 78}L${x + 54} ${y + 88}H${x + 62}L${x + 72} ${y + 78}V${y + 100}C${x + 72} ${y + 110} ${x + 66} ${y + 114} ${x + 66} ${y + 150}Z" fill="#292525"/><path d="M${x + 32} ${y + 146}C${x + 8} ${y + 146} ${x + 10} ${y + 118} ${x + 18} ${y + 112}" fill="none" stroke="#292525" stroke-width="7" stroke-linecap="round"/>`;
      if (k === 'one') w += `<path d="M${x + 14} ${y + 150}C${x + 14} ${y + 104} ${x + 74} ${y + 104} ${x + 76} ${y + 150}Z" fill="#8f6a33"/><circle cx="${x + 46}" cy="${y + 84}" r="19" fill="#734430"/><path d="M${x + 26} ${y + 88}A20 22 0 0 1 ${x + 66} ${y + 88}C${x + 60} ${y + 72} ${x + 34} ${y + 72} ${x + 26} ${y + 88}Z" fill="#292525"/>`;
      w += `<path d="M${x - 16} ${y + 150}H${x + 108}V${y + 164}H${x - 16}Z" fill="#ecd3a0"/><path d="M${x - 16} ${y + 160}H${x + 108}V${y + 170}H${x - 16}Z" fill="#8f6a33"/>`;
    }
    return wrap(800, 600, `<defs>${grad(s, '#cfae70', '#b08c4c', 1, 1)}</defs><path fill="url(#${s})" d="M0 0H800V600H0z"/>${w}`, 'A building at evening with a few lit windows: a reader, two friends talking, a cat and a plant');
  },
  'health-and-humanity'() {
    const s = `a${++n}`;
    return wrap(800, 600, `<defs>${grad(s, '#e9dcc8', '#d8c3a6')}${grad(s + 'b', '#fffaf0', '#e6d6bf')}</defs><path fill="url(#${s})" d="M0 0H800V600H0z"/><path d="M70 0H330L470 470H210Z" fill="#f6ecdb"/><path d="M0 470H800V600H0Z" fill="#a8794f"/><path d="M0 470H800V480H0Z" fill="#c4976a"/>
<path d="M820 200H770V520H820Z" fill="#70283d"/><path d="M430 400C500 380 700 372 820 380V520H430Z" fill="#8a3a50"/><path d="M430 400C500 380 700 372 820 380V410C700 400 520 408 430 432Z" fill="#a85868"/><path d="M640 330C680 306 780 308 800 330C812 360 804 388 780 394C730 400 670 398 646 388C626 372 626 344 640 330Z" fill="url(#${s}b)"/><path d="M560 384C600 372 700 372 820 378V414C720 404 620 408 548 420Z" fill="#fbf3e6"/><path d="M430 500H820V524H430Z" fill="#5a1d30"/><path d="M448 520H470V570H448ZM760 520H782V570H760Z" fill="#43131f"/>
<ellipse cx="270" cy="566" rx="150" ry="13" fill="#6f4a2c" opacity=".5"/><path d="M160 190C156 176 168 168 180 170L330 184C342 186 348 194 346 206L332 400H176Z" fill="#b49356"/><path d="M182 196L320 208L310 376H194Z" fill="#cdb079"/><path d="M160 190C156 176 168 168 180 170L194 400H176Z" fill="#8f6a33"/><path d="M168 392H352C366 392 368 420 352 422H168C152 420 152 392 168 392Z" fill="#70283d"/><path d="M168 392H352C358 392 362 398 362 404H158C158 398 162 392 168 392Z" fill="#a24c5f"/><path d="M174 420H192L182 566H168ZM330 420H348L356 566H342Z" fill="#8f6a33"/><path d="M212 420H224L222 540H212ZM300 420H312V540H302Z" fill="#6f4f22"/>
<path d="M206 176L300 184C304 236 296 268 302 322C284 330 270 318 256 326C240 332 224 320 208 324C214 270 202 230 206 176Z" fill="#a24c5f"/><path d="M206 176L236 179C240 230 230 270 236 325C226 322 216 321 208 324C214 270 202 230 206 176Z" fill="#c77a80"/><path d="M212 324V340M224 322V338M240 326V342M256 326V342M272 322V338M288 326V342" stroke="#a24c5f" stroke-width="4"/>
<path d="M392 352H474V364H392Z" fill="#6f4f22"/><path d="M426 364H440V566H426Z" fill="#8f6a33"/><path d="M400 566H466V574H400Z" fill="#6f4f22"/><path d="M410 288H456L450 352H416Z" fill="#fffaf0" opacity=".75"/><path d="M412 312H454L450 352H416Z" fill="#c9d3cb"/><path d="M412 312H424L426 352H416Z" fill="#eef2ec"/>`,
      'An empty chair drawn close to a bedside, with a folded shawl and a glass of water');
  },
  'faith-and-purpose'() {
    const s = `f${++n}`;
    return wrap(800, 600, `<defs>${grad(s, '#5a1d30', '#d98f74')}${grad(s + 'p', '#f8e3ba', '#d9a86c')}</defs><path fill="url(#${s})" d="M0 0H800V600H0z"/><circle cx="470" cy="330" r="210" fill="#e6a484" opacity=".28"/><circle cx="470" cy="330" r="140" fill="#f0bb93" opacity=".4"/><circle cx="470" cy="330" r="76" fill="#fdeecb"/>
<path d="M0 360C120 290 220 320 330 350S560 330 640 300S760 290 800 310V600H0Z" fill="#b46a66"/><path d="M0 420C140 350 260 400 400 396S660 350 800 390V600H0Z" fill="#8a3f52"/><path d="M0 500C160 420 320 450 470 456S700 440 800 470V600H0Z" fill="#6a2338"/><path d="M0 560C200 500 420 520 800 540V600H0Z" fill="#45121f"/>
<path d="M330 600C420 560 560 552 540 520C520 490 410 496 420 470C428 452 480 444 474 428C470 414 456 408 462 397L474 396C472 408 494 414 498 430C502 450 460 462 462 476C466 496 600 490 616 524C628 556 540 574 500 600Z" fill="url(#${s}p)"/>
<path d="M168 470C172 420 164 380 172 330" stroke="#2f0c16" stroke-width="13" fill="none"/><path d="M170 390C190 372 200 356 214 346M170 400C150 384 142 370 130 362" stroke="#2f0c16" stroke-width="7" fill="none"/><path d="M172 170C232 170 262 214 250 256C276 286 256 338 214 346C186 366 144 360 126 344C80 340 66 290 92 258C80 212 118 170 172 170Z" fill="#43131f"/><path d="M172 170C232 170 262 214 250 256C276 286 256 338 214 346C244 300 226 210 172 170Z" fill="#a4545a"/>`,
      'A path winding over hills toward a rising sun, past a single tree');
  },
  'work-and-leadership'() {
    const s = `w${++n}`;
    let st = '';
    for (let i = 0; i < 6; i++) { const x = 130 + i * 104, y = 520 - i * 66; st += `<path d="M${x} ${y}H800V${y + 67}H${x}Z" fill="${i % 2 ? '#8a3a50' : '#7d3047'}"/><path d="M${x - 10} ${y - 10}H800V${y + 5}H${x - 10}Z" fill="#e2b9a6"/><path d="M${x} ${y + 5}H${x + 104}V${y + 16}H${x}Z" fill="#5a1d30"/>`; }
    return wrap(800, 600, `<defs>${grad(s, '#f0e2cb', '#dcc19a', 1, 1)}</defs><path fill="url(#${s})" d="M0 0H800V600H0z"/><path d="M0 0H250L800 330V0Z" fill="#f9f0e0"/>
<path d="M650 -10V196H770V-10Z" fill="#b49356"/><path d="M664 -10V196H756V-10Z" fill="#fff3d2"/><path d="M0 586H800V600H0Z" fill="#a8794f"/>${st}
<path d="M112 586H20L30 500H102Z" fill="#b49356"/><path d="M112 586H70L74 500H102Z" fill="#8f6a33"/>${leaf(66, 502, 190, -20, '#4f5a37', '#76824f')}${leaf(66, 502, 220, 8, '#5b663f', '#87935c')}${leaf(66, 502, 150, 38, '#4f5a37', '#76824f')}${leaf(66, 502, 130, -52, '#4f5a37', '#6b7747')}
<g transform="translate(348 378)"><path d="M0 0H76V-14H0Z" fill="#292525"/><path d="M6 -14H72V-28H6Z" fill="#b49356"/><path d="M2 -28H66V-40H2Z" fill="#f5efe6"/><path d="M2 -28H66V-32H2Z" fill="#d3bd98"/></g>`,
      'A staircase climbing toward a lit doorway, with books resting on one step');
  },
  'experiences-and-reflections'() {
    const s = `e${++n}`;
    return wrap(800, 600, `<defs>${grad(s, '#2f2329', '#8a4a55')}${grad(s + 'l', '#a86a66', '#3a2029')}</defs><path fill="url(#${s})" d="M0 0H800V360H0z"/>${[[90, 70], [180, 130], [300, 50], [410, 110], [700, 60], [740, 170], [50, 190], [350, 170]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 2.5 : 4}" fill="#f3dcae"/>`).join('')}
<circle cx="570" cy="150" r="64" fill="#f8e8c6"/><path d="M570 86A64 64 0 0 1 570 214A84 84 0 0 0 570 86Z" fill="#e2c48e"/>
<path d="M0 300C90 240 170 270 260 296S420 250 520 280S700 240 800 280V370H0Z" fill="#5d2c3a"/><path d="M0 340C120 300 260 330 400 332S660 310 800 330V372H0Z" fill="#45202c"/><path fill="url(#${s}l)" d="M0 360H800V600H0z"/>
${[[570, 384, 60], [566, 406, 82], [574, 430, 58], [566, 456, 94], [574, 486, 66], [564, 520, 108], [572, 558, 74]].map(([x, y, w]) => `<path d="M${x - w} ${y}Q${x} ${y - 9} ${x + w} ${y}Q${x} ${y + 9} ${x - w} ${y}Z" fill="#f3dcae" opacity=".85"/>`).join('')}
<path d="M80 470Q250 500 420 470L400 520Q250 540 110 520Z" fill="#2a1218" opacity=".6"/><path d="M90 420C180 452 330 452 420 416C410 470 370 496 340 496H160C130 490 100 460 90 420Z" fill="#b49356"/><path d="M90 420C180 452 330 452 420 416L416 432C330 468 180 468 94 436Z" fill="#e6c78d"/>
<path d="M236 440C230 390 238 356 262 350C292 352 298 396 294 444Z" fill="#f5efe6"/><path d="M262 350C292 352 298 396 294 444H270C276 404 274 370 262 350Z" fill="#d3bd98"/><circle cx="264" cy="324" r="21" fill="#6a3b2c"/><path d="M243 330C238 296 292 292 286 328C276 312 256 312 243 330Z" fill="#1c1416"/><circle cx="256" cy="298" r="11" fill="#1c1416"/><path d="M288 380L372 466" stroke="#8f6a33" stroke-width="7" stroke-linecap="round"/><path d="M364 456L396 500" stroke="#8f6a33" stroke-width="16" stroke-linecap="round"/>`,
      'Someone rowing a small boat across still water under a full moon');
  },
};
export const plate = (name, decorative) => {
  const out = (scenes[name] || scenes['life-and-becoming'])();
  return decorative ? out.replace(/role="img" aria-label="[^"]*"/, 'aria-hidden="true"') : out;
};
