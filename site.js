'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const root = document.documentElement;
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const zh = () => root.lang === 'zh-CN';
const translate = (english, chinese) => zh() ? chinese : english;
const storeSetting = (key, value) => {
  try { localStorage.setItem('yp-' + key, value); } catch {}
};

// These light paths are decorative. All measured curves appear with the papers.
function drawField() {
  const svg = $('#waves');
  const parts = [`<defs>
    <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#83c0ff" stop-opacity="0"/>
      <stop offset=".16" stop-color="#76b8fa" stop-opacity=".17"/>
      <stop offset=".36" stop-color="#488ffe" stop-opacity=".64"/>
      <stop offset=".55" stop-color="#2856f3"/>
      <stop offset=".77" stop-color="#5966ed"/>
      <stop offset="1" stop-color="#28a9ea"/>
    </linearGradient>
    <linearGradient id="ice">
      <stop offset="0" stop-color="#62bfff" stop-opacity="0"/>
      <stop offset=".26" stop-color="#62bfff" stop-opacity=".15"/>
      <stop offset=".48" stop-color="#1798ea"/>
      <stop offset=".7" stop-color="#37d6f2"/>
      <stop offset="1" stop-color="#2964fc"/>
    </linearGradient>
    <radialGradient id="glow">
      <stop offset="0" stop-color="white" stop-opacity=".96"/>
      <stop offset=".22" stop-color="#faffff" stop-opacity=".76"/>
      <stop offset="1" stop-color="#c3e7ff" stop-opacity="0"/>
    </radialGradient>
  </defs>`];
  // Trace two existing fibers. The short strokes share a leading edge and
  // fade into the longer tail, even when the wave field changes aspect ratio.
  function pulse(d) {
    return `<g class="pulse" display="none" fill="none" stroke-linecap="round">
      <path d="${d}" pathLength="1000" style="--tail:76px" stroke="currentColor" stroke-width="2.1" stroke-opacity=".35"/>
      <path d="${d}" pathLength="1000" style="--tail:38px" stroke="currentColor" stroke-width="3" stroke-opacity=".58"/>
      <path d="${d}" pathLength="1000" style="--tail:17px" stroke="white" stroke-width="1.6" stroke-opacity=".9"/>
      <path d="${d}" pathLength="1000" style="--tail:1px" stroke="currentColor" stroke-width="8" stroke-opacity=".26"/>
      <path d="${d}" pathLength="1000" style="--tail:1px" stroke="white" stroke-width="4.2"/>
    </g>`;
  }
  function strand(count, color, width, opacity, curve, litIndex) {
    const layer = litIndex === undefined ? 'ribbon' : 'fiber';
    parts.push(`<g class="${layer}" fill="none" stroke="url(#${color})" stroke-width="${width}">`);
    let trace = '';
    for (let i=0; i<count; i++) {
      const u = i/(count-1);
      const d = curve(u).map(n => typeof n==='number' ? n.toFixed(2) : n).join(' ');
      const alpha = opacity*(.45+.55*Math.sin(u*Math.PI));
      parts.push('<path opacity="'+alpha.toFixed(2)+'" d="'+d+'"/>');
      if (i === litIndex) trace = pulse(d);
    }
    parts.push('</g>', trace);
  }
  // The two beams change curvature across their widths. Keep the pulses
  // attached to real strands so the light stays aligned at any screen size.
  strand(34, 'beam', 1, .57, t=>[
    'M',-20,397+86*t,'C',260,520-61*t,335,439-194*t,492,265+76*t,
    'S',665,454+88*t,819,316+11*t,'S',962,40+151*t,1100,33+182*t
  ], 12);
  strand(28, 'ice', 1, .48, t=>[
    'M',30,393+104*t,'C',310,443-86*t,339,528-118*t,522,304-103*t,
    'S',710,97+308*t,858,168+110*t,'S',1010,119-195*t,1100,38+68*t
  ]);
  strand(24, 'beam', 1, .4, t=>[
    'M',50,430+55*t,'C',290,362+174*t,383,504-66*t,525,182+65*t,
    'S',726,159+178*t,872,226+145*t,'S',1010,64+214*t,1100,87+297*t
  ]);
  strand(15, 'ice', 1.1, .47, t=>[
    'M',-10,500,'C',297,462-180*t,403,513+55*t,536,356-72*t,
    'S',718,401+79*t,853,364-110*t,'S',1060,93+354*t,1120,110+330*t
  ], 11);
  let seed=442;
  const rand=()=> (seed=(seed*16807)%2147483647)/2147483647;
  for(let i=0;i<48;i++){
    const x=260+rand()*760;
    const y=305+80*Math.cos(x/87)+(rand()-.52)*(120+rand()*290);
    const radius=(rand()**3*1.8+.44);
    const a=((x<420?.18:.5)*rand()+.1);
    parts.push(`<circle cx="${x}" cy="${y}" r="${radius}" fill="#408fff" opacity="${a}"/>`);
  }
  for (const [x,y,r] of [[490,292,3.4],[531,211,2.8],[944,169,3.4],[823,320,3],[367,406,2.8],[874,274,2.7]]) {
    parts.push(`<circle cx="${x}" cy="${y}" r="${r*4}" fill="url(#glow)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`);
  }
  svg.innerHTML = parts.join('');
}
drawField();

// The page is readable without JS. Only start an entrance when an item
// reaches the viewport, and keep it still on subsequent visits.
function observeMotion() {
  if (!motion.matches || !('IntersectionObserver' in window)) return;
  const hero = $('#about');
  let firstFrame = true;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const element = entry.target;
      if (element === hero) {
        hero.classList.toggle('lit', entry.isIntersecting);
      } else if (entry.isIntersecting) {
        observer.unobserve(element);
        if (!firstFrame && !root.classList.contains('paused-motion') &&
            entry.boundingClientRect.top > 0 && !element.matches(':target, :focus-within')) {
          element.classList.add('arrived');
        }
      }
    }
    firstFrame = false;
  });
  observer.observe(hero);
  $$('.topic, .paper, .timeline h3, .timeline article, .honors li').forEach(el => observer.observe(el));
}
observeMotion();

const nav = $('#nav');
const menu = $('#menu');
const compactNav = matchMedia('(max-width:940px)');
const items = $$('#nav a');
const anchors = items.map(a => $(a.hash));
const setMenu = open => {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
};
menu.onclick = () => setMenu(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if(!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if(event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', e=>{
  if(!e.target.closest('.bar')) setMenu(false);
});
function alignMarker() {
  if (compactNav.matches) return;
  const active = nav.querySelector('[aria-current]');
  if (!active || !active.offsetWidth) return;
  nav.style.setProperty('--marker-x', active.offsetLeft + 'px');
  nav.style.setProperty('--marker-width', active.offsetWidth + 'px');
}
function highlight() {
  let current = 0;
  const threshold = $('.masthead').offsetHeight + Math.min(155, innerHeight * .18);
  anchors.forEach((section,index)=>{
    if(section.getBoundingClientRect().top <= threshold) current = index;
  });
  if(scrollY + innerHeight >= root.scrollHeight-3) current = anchors.length-1;
  if (items[current].hasAttribute('aria-current')) return;
  items.forEach((a,index)=>{
    if(index === current) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
  alignMarker();
}
let pending = false;
function schedule() {
  if(pending) return;
  pending = true;
  requestAnimationFrame(()=>{ highlight(); pending = false; });
}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule);
addEventListener('load', () => { highlight(); alignMarker(); });
if ('ResizeObserver' in window) {
  const markerObserver = new ResizeObserver(alignMarker);
  markerObserver.observe(nav);
} else {
  addEventListener('resize', alignMarker);
}
compactNav.addEventListener('change',()=>setMenu(false));

const reader = $('#reader');
const body = $('#dialog-body');
const animationToggle = $('#animations');
const previews = $$('.topic .art[data-preview]');
const inView = new Set();
const gloveButton = $('[data-topic="sensing"]');
const gloveCard = gloveButton.closest('article');
let gloveDemo;
function getDemo() {
  // Import directly into this page so the video resolves URLs against the live document.
  if (!gloveDemo) gloveDemo=document.importNode(gloveCard.querySelector('template').content.firstElementChild,true);
  return gloveDemo;
}
const allowPreviews = () => motion.matches && !navigator.connection?.saveData;
let animating = allowPreviews();
let previewsReady = false;
let enlargedArt = null;

// Only the light field follows the pointer. No frame loop runs while idle.
const heroArea = $('#about');
const waves = $('#waves');
const finePointer = matchMedia('(hover:hover) and (pointer:fine)');
let fieldFrame=0;
function resetField() {
  cancelAnimationFrame(fieldFrame);
  fieldFrame=0;
  waves.style.removeProperty('translate');
}
heroArea.addEventListener('pointermove',({clientX,clientY,pointerType})=>{
  if (fieldFrame || !animating || !motion.matches || !finePointer.matches || pointerType==='touch') return;
  fieldFrame=requestAnimationFrame(()=>{
    fieldFrame=0;
    const box=heroArea.getBoundingClientRect();
    const dx=((clientX-box.left)/box.width-.5)*22;
    const dy=((clientY-box.top)/box.height-.5)*16;
    waves.style.translate=dx.toFixed(1)+'px '+dy.toFixed(1)+'px';
  });
},{passive:true});
heroArea.addEventListener('pointerleave',resetField);

function labelAnimations() {
  if (!animationToggle) return;
  root.classList.toggle('paused-motion',!animating);
  const label = animating ? translate('Pause animations','暂停动画') : translate('Play animations','播放动画');
  animationToggle.classList.toggle('paused',!animating);
  animationToggle.setAttribute('aria-label',label);
  animationToggle.querySelector('span').textContent=label;
}
function makePreview(art) {
  const clip=document.createElement('video');
  clip.muted=true;
  clip.playsInline=true;
  clip.loop=true;
  clip.preload='none';
  clip.poster=art.querySelector('img').src;
  clip.setAttribute('aria-hidden','true');
  clip.addEventListener('playing',()=>clip.classList.add('ready'),{once:true});
  clip.src=art.dataset.preview;
  return clip;
}
// Keep the still in place until decoding succeeds. Offscreen cards never start a download.
function syncPreviews() {
  const active=previewsReady && animating && !reader.open && !document.hidden;
  for (const art of previews) {
    let clip=art.querySelector('video');
    if (!active || !inView.has(art)) {
      clip?.pause();
      continue;
    }
    if (!clip) {
      clip=makePreview(art);
      art.querySelector('img').after(clip);
    }
    if (clip.paused) clip.play().catch(()=>{}); // Static fallback on playback restrictions.
  }
}
if (animationToggle && 'IntersectionObserver' in window) {
  animationToggle.hidden=false;
  // Defer decorative traffic until the portrait is ready. A click always bypasses this gate.
  const startPreviews=()=>{
    if (previewsReady) return;
    previewsReady=true;
    syncPreviews();
  };
  const portrait=$('.portrait img');
  if (!portrait.complete) {
    portrait.addEventListener('load',startPreviews,{once:true});
    portrait.addEventListener('error',startPreviews,{once:true});
    setTimeout(startPreviews,1500);
  } else requestAnimationFrame(startPreviews);
  // A navigation jump can briefly pass all three cards. Only start a new
  // download if the card stays in view. Buffered players resume immediately.
  const pendingClips=new Map();
  const threshold=.35;
  const observer=new IntersectionObserver(entries=>{
    for (const {target:art,intersectionRatio} of entries) {
      clearTimeout(pendingClips.get(art));
      pendingClips.delete(art);
      if (intersectionRatio<threshold) {
        inView.delete(art);
      } else if (art.querySelector('video')) {
        inView.add(art);
      } else {
        pendingClips.set(art,setTimeout(()=>{
          pendingClips.delete(art);
          inView.add(art);
          if (gloveCard.contains(art) && !navigator.connection?.saveData) getDemo();
          syncPreviews();
        },180));
      }
    }
    syncPreviews();
  },{threshold});
  previews.forEach(art=>observer.observe(art));
  const setAnimating=enabled=>{
    animating=enabled;
    if (!enabled) resetField();
    labelAnimations();
    syncPreviews();
  };
  animationToggle.onclick=()=>setAnimating(!animating);
  motion.addEventListener('change',()=>setAnimating(allowPreviews()));
  document.addEventListener('visibilitychange',syncPreviews);
}

// Reuse one native player. Warm the experiment only on deliberate interest.
let warmTimer;
function warmDemo() {
  const connection=navigator.connection;
  if (!animating || connection?.saveData || ['slow-2g','2g','3g'].includes(connection?.effectiveType) ||
      !inView.has(gloveCard.querySelector('.art')) || document.hidden || reader.open) return;
  const video=getDemo().querySelector('video');
  if (video.preload==='auto') return;
  video.preload='auto';
  if (video.networkState===HTMLMediaElement.NETWORK_EMPTY) video.load();
}
gloveCard.addEventListener('pointerenter',e=>{
  if (e.pointerType==='mouse') warmTimer=setTimeout(warmDemo,380);
});
gloveCard.addEventListener('pointerleave',()=>clearTimeout(warmTimer));
gloveCard.addEventListener('focusin',warmDemo);

const languageItems = $$('[data-zh]').map(el=>[el,el.textContent]);
const labels = $$('[data-label]').map(el=>[el,el.getAttribute('aria-label')]);
const alternatives = $$('img[data-alt]').map(el=>[el,el.alt]);
function updateLanguage(){
  languageItems.forEach(([el,en])=> el.textContent = translate(en,el.dataset.zh));
  labels.forEach(([el,en])=> el.setAttribute('aria-label', translate(en,el.dataset.label)));
  alternatives.forEach(([el,en])=> el.alt=translate(en,el.dataset.alt));
  labelAnimations();
  document.title=translate('Yikang Peng 彭怡康 | Photonics Research','彭怡康 Yikang Peng | 学术主页');
  highlight();
  alignMarker();
}
function updateTheme() {
  const dark = root.dataset.theme==='dark';
  $('#theme').setAttribute('aria-pressed',String(dark));
  $('meta[name=theme-color]').content = dark ? '#0c1525' : '#ffffff';
}
$('#lang').onclick = () => {
  const active = $('#nav [aria-current]');
  const section = $(active.hash);
  const start = section.getBoundingClientRect().top;
  root.lang = zh() ? 'en' : 'zh-CN';
  storeSetting('language', zh()?'zh':'en');
  updateLanguage();
  if (active!==items[0]) scrollBy({top:section.getBoundingClientRect().top-start,behavior:'instant'});
};
function toggleTheme() {
  root.dataset.theme = root.dataset.theme==='dark' ? 'light' : 'dark';
  storeSetting('theme',root.dataset.theme);
  updateTheme();
}
$('#theme').onclick = () => {
  if (!motion.matches || !document.startViewTransition) return toggleTheme();
  // Resizing the viewport can skip the crossfade. The theme still updates.
  document.startViewTransition(toggleTheme).ready.catch(()=>{});
};
updateLanguage();
updateTheme();

function showReader(title,media=false) {
  $('#dialog-title').textContent = title;
  reader.classList.toggle('media',media);
  if(!reader.open) reader.showModal();
  syncPreviews();
  reader.scrollTop=0;
  $('.dismiss').focus({preventScroll:true});
}
$('.dismiss').onclick = ()=>reader.close();
reader.addEventListener('close', () => {
  if (reader.open) return;
  const clip=body.querySelector('video');
  clip?.pause();
  if (enlargedArt) {
    const still=enlargedArt.querySelector('img');
    clip.replaceWith(still.cloneNode());
    clip.controls=false;
    clip.removeAttribute('aria-label');
    clip.setAttribute('aria-hidden','true');
    still.after(clip);
    enlargedArt=null;
  }
  syncPreviews();
});
// Keep the content through the exit fade. Each opener replaces it before showModal().
reader.addEventListener('click',e=>{
  if(e.target!==reader) return;
  const b=reader.getBoundingClientRect();
  if(e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom) reader.close();
});
const research = {
  networks: {
    en: [
      'In Prof. Jingwen Ma’s group at SUSTech, I built a GPU-accelerated simulator for optical neural networks. It uses Fresnel diffraction and the angular spectrum method to calculate the light field at each layer.',
      'I model the discrete phase settings available on a physical modulator. By varying network depth and regularization, I study how these choices affect convergence when the signal is noisy.',
      'I also model pulse propagation in optical fibers, including broadening from group velocity dispersion and the nonlinear phase shift from the Kerr effect.'
    ],
    zh: [
      '在南方科技大学马静文副教授课题组，我开发了 GPU 加速的光学神经网络仿真器，用菲涅耳衍射和角谱法逐层计算光场分布。',
      '实际的纯相位调制器只能在有限的相位值之间切换。我在训练中模拟这一限制，比较不同网络深度和正则化设置下，噪声对训练收敛的影响。',
      '在光纤传播模型中，我还考察了群速度色散引起的脉冲展宽，以及克尔效应引起的非线性相移。'
    ],
    links: [['https://www.jwma-lab.com/','MacroPhotonic Lab','宏观光子实验室官网'],['#research-experience','Research experience','研究经历'],['assets/research/optical-network.mp4','Full-size animation','高清动画']]
  },
  sensing: {
    en: [
      'At Sun Yat-sen University, I led a provincial-level undergraduate innovation project on wearable optical fiber sensors. Prof. Qingming Chen advised the project, which received an “Excellent” rating.',
      'When a finger bends, it stretches a dye-doped polymer fiber. Light travels farther through the dye, so less reaches the detector. We use that change in intensity to estimate the bend angle.',
      'Our sensor achieved a sensitivity of 23.46 dB per unit strain. Using a light sensor and a microcontroller, we built a portable system that measured finger bending angles from 0° to 30°.',
      'For FOSGlove, I designed and built a five-channel optical readout. I trained a neural network to convert the five signals into joint angles that drive the robotic hand.'
    ],
    zh: [
      '在中山大学陈庆明副教授的指导下，我担任省级大创项目负责人，带领团队研发可穿戴光纤传感器。项目获评“优秀”。',
      '手指弯曲时，手套上的染料掺杂聚合物光纤随之拉伸。光在纤维中传播的距离变长，染料吸收的光也随之增多。我们利用透射光强的变化估计手指弯曲的角度。',
      '传感器的应变灵敏度达到 23.46 dB/ε。我们还用光传感器和微控制器搭建了便携系统，测量了 0° 到 30° 的手指弯曲角度。',
      '我为 FOSGlove 设计并搭建了五通道光学读出系统，训练神经网络将五路光强信号转换为手指关节角度，驱动机械手复现手势。'
    ],
    links: [['#publications','Papers','相关论文'],['files/fosglove.mp4','HD video (MP4)','高清实拍 (MP4)'],['files/fosglove-poster.webp','Project poster (中文)','项目海报'],['https://mst.sysu.edu.cn/article/1368','SYSU feature','学院报道']]
  },
  photonics: {
    en: [
      'My first research project at Sun Yat-sen University focused on active devices for on-chip waveguides. In Prof. Qingming Chen’s group, I helped fabricate devices, carry out optical tests, and analyze measurements.',
      'That work taught me how to connect device fabrication with the signals we measure. I later applied the same approach to flexible fibers, where geometry and dye concentration both influence the light reaching the detector.'
    ],
    zh: [
      '我在中山大学参与的第一个研究项目是片上集成光波导有源器件。在陈庆明副教授的课题组，我参与了器件制备、光学测试和实验数据分析。',
      '这段经历让我开始关注制备工艺与测量信号之间的关系。后来研究柔性光纤时，我也沿用了这种思路，考察纤维几何尺寸和染料浓度如何影响探测器接收到的光强。'
    ],
    links: [['https://mst.sysu.edu.cn/node/441','Research group at SYSU','导师主页'],['#research-experience','Research experience','研究经历'],['assets/research/integrated-photonics.mp4','Full-size animation','高清动画']]
  }
};

const citations = {
  'cleo-2026': `@inproceedings{peng2026optical,
  author = {Peng, Yikang and Li, Xiaoshi and Meng, Ke and Fang, Jiayi and Wang, Jianting and Liu, Xi and Chen, Qingming},
  title = {A dye doped polymer fiber based optical strain sensor},
  booktitle = {CLEO 2026},
  publisher = {Optica Publishing Group},
  year = {2026},
  pages = {JW1.92},
  doi = {10.1364/CLEO_AT.2026.JW1.92}
}`,
  'cleo-pr-2026': `@inproceedings{li2026portable,
  author = {Li, Xiaoshi and Fang, Jiayi and Peng, Yikang and Chen, Qingming},
  title = {Portable Dye-Doped Polymer Optical Fiber Sensor for Wearable Finger Bending Detection},
  booktitle = {2026 Conference on Lasers and Electro-Optics Pacific Rim (CLEO-PR)},
  publisher = {IEEE},
  year = {2026},
  pages = {1--2},
  doi = {10.1109/CLEO-PR70283.2026.11765722}
}`,
  'acp-2025': `@inproceedings{ma2025strain,
  author = {Ma, Yufei and Li, Xiaoshi and Liang, Yongzheng and Peng, Yikang and Xie, Boran and Chen, Qingming},
  title = {A Dye-doped Polymer Fiber Based Strain Sensor},
  booktitle = {2025 Asia Communications and Photonics Conference (ACP)},
  publisher = {IEEE},
  year = {2025},
  pages = {1--3},
  doi = {10.1109/ACP66871.2025.11350589}
}`
};

function viewImage(src, title, alt, preview) {
  const image = new Image();
  // The existing thumbnail stays visible while the browser decodes the original.
  image.decoding='async';
  image.onload=image.onerror=()=>{
    image.onload=image.onerror=null;
    if (reader.open && body.contains(image)) image.src=src;
  };
  image.src=preview || 'assets/preview/'+src.split('/').pop();
  image.alt = alt;
  image.className = 'viewer';
  const link = document.createElement('a');
  link.href = src;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = translate('Open full resolution','查看原图');
  link.className = 'viewer-link';
  image.onclick = () => image.classList.toggle('zoom');
  body.replaceChildren(image,link);
  showReader(title,true);
}
function showResearch(button){
  const info = research[button.dataset.topic];
  const card = button.closest('article');
  const demo = card===gloveCard;
  const art = card.querySelector('.art');
  const visual = demo ? getDemo() : art.cloneNode(false);
  if (!demo) {
    // Move the buffered player into the dialog instead of requesting the same clip twice.
    enlargedArt=art;
    const clip=art.querySelector('video') || makePreview(art);
    clip.controls=true;
    clip.removeAttribute('aria-hidden');
    clip.setAttribute('aria-label',button.textContent);
    visual.append(clip);
  }
  const texts = translate(info.en,info.zh).map(text=>{
    const p=document.createElement('p');
    p.textContent=text;
    return p;
  });
  const resources=document.createElement('div');
  resources.className='resources';
  for (const [href,en,cn] of info.links) {
    const link = document.createElement('a');
    link.textContent = translate(en,cn);
    link.href=href;
    if(href.startsWith('#')) link.onclick=()=>reader.close();
    else if (href.endsWith('.webp')) {
      link.onclick=e=>{
        e.preventDefault();
        viewImage(href,translate('FOSGlove · Project poster','FOSGlove 项目海报'),link.textContent);
      };
    } else {
      link.target='_blank';
      link.rel='noopener';
    }
    resources.append(link);
  }
  body.replaceChildren(visual,...texts,resources);
  showReader(button.textContent, Boolean(demo));
  // Only the glove opens the actual experiment. Other topics enlarge their animation.
  const video = visual.querySelector('video');
  if (demo && video.currentTime) video.currentTime=0;
  if (video && animating) {
    video.muted = true;
    video.play().catch(() => {}); // Native controls remain available if playback is blocked.
  }
}
$$('[data-topic]').forEach(b=>b.onclick=()=>showResearch(b));
$('#watch-glove')?.addEventListener('click',()=>showResearch(gloveButton));
$$('.figure').forEach(b=>{
  b.onclick=()=>{
    const img = b.querySelector('img');
    const venue=b.closest('article').querySelector('.venue').firstChild.textContent;
    viewImage(img.dataset.full || img.src,venue+translate(' · Experiment',' 实验图'),img.alt,img.src);
  };
});
$$('[data-poster]').forEach(a=>{
  a.setAttribute('aria-haspopup','dialog');
  a.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
    e.preventDefault();
    const paper=a.closest('article');
    viewImage(a.href,paper.querySelector('.venue').firstChild.textContent+translate(' · Poster',' 海报'),paper.querySelector('h3').textContent);
  };
});
async function copyText(el) {
  try { await navigator.clipboard.writeText(el.textContent); return true; }
  catch {
    const range = document.createRange();
    range.selectNodeContents(el);
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    try {
      if(document.execCommand('copy')) { selection.removeAllRanges(); return true; }
    } catch {}
    return false;
  }
}
let noticeTimer;
$('#copy-email').onclick=async()=>{
  const ok = await copyText($('.mail a'));
  $('#notice').textContent = ok ? translate('Email address copied','邮箱地址已复制') : translate('Email selected. Copy the selection.','邮箱已选中，请手动复制。');
  clearTimeout(noticeTimer);
  noticeTimer=setTimeout(()=>$('#notice').textContent='',2300);
};
$$('[data-cite]').forEach(button=>{
  button.onclick=()=>{
    const paper = button.closest('article');
    const pre=document.createElement('pre');
    pre.textContent=citations[paper.id];
    const copy=document.createElement('button');
    copy.className='primary copy';
    copy.textContent=translate('Copy BibTeX','复制 BibTeX');
    copy.setAttribute('aria-live','polite');
    copy.onclick=async()=>{
      const ok=await copyText(pre);
      copy.textContent = ok ? translate('Copied','已复制') : translate('Citation selected. Copy the selection.','引用已选中，请手动复制。');
    };
    body.replaceChildren(pre,copy);
    showReader(paper.querySelector('.venue').firstChild.textContent+' · BibTeX');
  };
});
