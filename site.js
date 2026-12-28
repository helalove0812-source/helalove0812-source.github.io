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
      <stop offset=".36" stop-color="#488ffe" stop-opacity=".62"/>
      <stop offset=".55" stop-color="#2168ff"/>
      <stop offset=".8" stop-color="#236bf8"/>
      <stop offset="1" stop-color="#50a4fe"/>
    </linearGradient>
    <linearGradient id="ice">
      <stop offset="0" stop-color="#62bfff" stop-opacity="0"/>
      <stop offset=".26" stop-color="#62bfff" stop-opacity=".15"/>
      <stop offset=".48" stop-color="#399fec"/>
      <stop offset=".7" stop-color="#79deff"/>
      <stop offset="1" stop-color="#1a62fd"/>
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
  strand(35, 'ice', .85, .27, t=>[
    'M',-20,398+103*t,'C',242,477-94*t,267,431-242*t,431,311-97*t,
    'S',630,498+135*t,818,327+11*t,'S',998,3+284*t,1135,74+235*t
  ], 13);
  strand(44, 'beam', 1.05, .5, t=>[
    'M',-20,442+66*t,'C',161,481+56*t,255,427-147*t,404+40*t,284+108*t,
    'S',593,257-264*t,749+50*t,329-78*t,'S',980,46+180*t,1120,81+204*t
  ]);
  strand(28, 'ice', 1.1, .52, t=>[
    'M',0,365+88*t,'C',197,469+36*t,315,464-24*t,473,345-151*t,
    'S',707,341-290*t,842,213+82*t,'S',1065,80+380*t,1200,20+231*t
  ]);
  strand(22, 'beam', .9, .29, t=>[
    'M',-2,361+93*t,'C',250,483-65*t,363,412+50*t,520,268+126*t,
    'S',768,16-72*t,883,159-81*t,'S',1010,466-128*t,1190,361-174*t
  ], 17);
  strand(9, 'beam', .72, .34, t=>[
    'M',0,530,'C',260,336-197*t,368,525+65*t,510+46*t,352,
    'S',835,-60+120*t,1080,156+126*t
  ]);
  let seed=442;
  const rand=()=> (seed=(seed*16807)%2147483647)/2147483647;
  for(let i=0;i<104;i++){
    const x=260+rand()*760;
    const y=305+80*Math.cos(x/87)+(rand()-.52)*(120+rand()*290);
    const radius=(rand()**3*2.35+.58);
    const a=((x<420?.18:.5)*rand()+.1);
    parts.push(`<circle cx="${x}" cy="${y}" r="${radius}" fill="#408fff" opacity="${a}"/>`);
  }
  for (const [x,y,r] of [[364,382,3],[466,309,3],[536,230,4.1],[843,305,3.5],[950,207,3.5],[824,162,2.5],[315,409,2.3],[882,267,2.6]]) {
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
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const element = entry.target;
      if (element === hero) {
        hero.classList.toggle('lit', entry.isIntersecting);
      } else if (entry.isIntersecting) {
        observer.unobserve(element);
        if (entry.boundingClientRect.top > 0 && !element.matches(':target, :focus-within')) {
          element.classList.add('arrived');
        }
      }
    }
  });
  observer.observe(hero);
  $$('.topic, .paper, .timeline article, .honors li').forEach(el => observer.observe(el));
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
const gloveCard = $('[data-topic="sensing"]').closest('article');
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

function labelAnimations() {
  if (!animationToggle) return;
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
  const observer=new IntersectionObserver(entries=>{
    for (const entry of entries) {
      if (entry.intersectionRatio>=.18) {
        inView.add(entry.target);
        // The small poster is useful on touch screens too. Leave the video unopened.
        if (gloveCard.contains(entry.target) && !navigator.connection?.saveData) getDemo();
      } else inView.delete(entry.target);
    }
    syncPreviews();
  },{threshold:.18});
  previews.forEach(art=>observer.observe(art));
  const setAnimating=enabled=>{
    animating=enabled;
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
  if (navigator.connection?.saveData || document.hidden || reader.open) return;
  const video=getDemo().querySelector('video');
  if (video.preload==='auto') return;
  video.preload='auto';
  if (video.networkState===HTMLMediaElement.NETWORK_EMPTY) video.load();
}
gloveCard.addEventListener('pointerenter',e=>{
  if (e.pointerType==='mouse') warmTimer=setTimeout(warmDemo,180);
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
  if (motion.matches && document.startViewTransition) document.startViewTransition(toggleTheme);
  else toggleTheme();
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
      'At SUSTech, I work with Prof. Jingwen Ma on optical neural networks. My simulator follows a light field as it diffracts between layers. I use Fresnel and angular spectrum methods to calculate the field at each plane.',
      'A physical modulator can adjust phase only in finite steps. I include that constraint during training and study how layer depth and regularization affect convergence in the presence of noise.',
      'For propagation in fibers, I also model how dispersion broadens a pulse and how the Kerr effect changes its phase.'
    ],
    zh: [
      '在南方科技大学，我跟随马静文副教授研究光学神经网络。我用菲涅耳衍射和角谱法模拟光场在不同衍射层之间的传播。',
      '实际器件只能以有限的精度调节相位。我把纯相位调制和有限分辨率这两项约束纳入训练，观察有噪声时网络深度与正则化对收敛的影响。',
      '在光纤传播模型中，我还考察了群速度色散引起的脉冲展宽，以及克尔效应引起的非线性相移。'
    ],
    links: [['https://www.jwma-lab.com/','MacroPhotonic Lab','宏观光子实验室官网'],['#research-experience','Research experience','研究经历'],['assets/research/optical-network.mp4','Full-size animation','高清动画']]
  },
  sensing: {
    en: [
      'At Sun Yat-sen University, I led a provincial-level undergraduate innovation project on wearable optical fiber sensors under the supervision of Prof. Qingming Chen. The project earned an “Excellent” rating.',
      'A finger bends, stretching a short section of dye-doped polymer fiber. The longer optical path lets the dye absorb more light. Measuring the transmitted light gives us a way to estimate the bend angle.',
      'Our sensor achieved a sensitivity of 23.46 dB per unit strain. Using a light sensor and a microcontroller, we built a portable system that measured finger bending angles from 0° to 30°.',
      'For FOSGlove, I built a five-channel readout and trained a neural network to estimate finger joint angles. Those estimates drive a robotic hand.'
    ],
    zh: [
      '在中山大学陈庆明副教授的指导下，我担任省级大创项目负责人，带领团队研发可穿戴光纤传感器。项目获评“优秀”。',
      '弯曲手指会拉伸一小段掺有染料的聚合物光纤。光在纤维中经过的路径越长，染料吸收的光就越多。通过测量透射光强，我们可以估计手指弯曲的角度。',
      '传感器的应变灵敏度达到 23.46 dB/ε。我们还用光传感器和微控制器搭建了便携系统，测量了 0° 到 30° 的手指弯曲角度。',
      '在 FOSGlove 项目中，我搭建了五通道读出系统，训练神经网络从光强信号中估计各关节的角度，再驱动机械手复现动作。'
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
  if (video && (demo ? motion.matches : animating)) {
    video.muted = true;
    video.play().catch(() => {}); // Native controls remain available if playback is blocked.
  }
}
$$('[data-topic]').forEach(b=>b.onclick=()=>showResearch(b));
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
