/* Điều hướng và tương tác. Nội dung sáu bài nằm ở du-an.js. */
'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

// Bộ biểu tượng nét mảnh sử dụng chung, không cần tải thư viện.
const paths = {
  mail: 'M4 4.5h16q2 0 2 2v11q0 2-2 2H4q-2 0-2-2v-11q0-2 2-2ZM3 6l9 7 9-7',
  cap:'M1.5 9 12 4l10.5 5L12 14 1.5 9Zm4.3 2.5v5.2q6.2 4.8 12.4 0v-5.2M22 10v6',
  bank:'M2 8h20L12 2 2 8ZM5 11v7m5-7v7m4-7v7m5-7v7M2 21h20',
  right:'M4 12h16m-7-7 7 7-7 7',
  left:'M20 12H4m7-7-7 7 7 7',
  down:'M12 4v16m-7-7 7 7 7-7',
  up:'M12 20V4m-7 7 7-7 7 7',
  x:'M5 5l14 14M5 19 19 5',
  menu:'M3 5h18M3 12h18M3 19h18',
  folder:'M4 5h5l2 2h9q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM3 11h18',
  chat:'M6 17 2 21l.5-14Q3 3 7 3h10q5 0 5 5v4q0 5-5 5H6ZM8 8l-2 2 2 2m8-4 2 2-2 2M13 7l-2 6',
  search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0Zm-2 6 6 6M7 10h6M7 7h4',
  shield:'M12 2q5 3 9 3v6q0 7-9 11-9-4-9-11V5q4 0 9-3Zm-4 10 3 3 5-6',
  palette:'M12 22a10 10 0 1 1 10-10q0 4-4 4h-3q-2 0-1 2.5T12 22ZM7 10a.8.8 0 1 1-1.6 0 .8.8 0 0 1 1.6 0ZM12 6a.8.8 0 1 1-1.6 0 .8.8 0 0 1 1.6 0ZM18 9a.8.8 0 1 1-1.6 0 .8.8 0 0 1 1.6 0ZM9 15a.8.8 0 1 1-1.6 0 .8.8 0 0 1 1.6 0Z',
  users:'M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM2 20v-1q0-4 5-4h4q5 0 5 4v1M17 4a4 4 0 0 1 0 8m2 3q3 1 3 5',
  target:'M21 11a9 9 0 1 1-8-8M17 12a5 5 0 1 1-5-5m0 5 9-9m-3-1v4h4',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14',
  image:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 5 5 3-3 5 5M17 8.5a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 0 1 3.6 0Z',
  spark:'M10 3q1 9 8 10-7 1-8 9-1-8-8-9 7-1 8-10ZM19 2v6m-3-3h6',
  heart:'M12 21L4 13C-3 5 7-1 12 6 17-1 27 5 20 13Z',
  check:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM7 12l3 3 7-7',
  send:'M22 2 2 10l8 4 4 8 8-20Zm0 0L10 14',
  copy:'M8 8h13v13H8zM4 16H3V3h13v1',
  film:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM10 8l6 4-6 4Z',
  download:'M12 2v13m-5-5 5 5 5-5M3 16v3q0 2 2 2h14q2 0 2-2v-3',
  zoom:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM16 16l6 6M6 10h8m-4-4v8',
  shrink:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM16 16l6 6M6 10h8',
  radar:'M12 2 19 5 22 12 19 19 12 22 5 19 2 12 5 5ZM12 7l6 5-6 6-5-6ZM12 2v5m0 11v4M2 12h5m11 0h4',
  table:'M3 4h18v16H3ZM3 9h18M3 14.5h18M10 9v11',
  print:'M6 7V3h12v4M6 17H2V8h20v9h-4M6 14h12v7H6ZM18 11h1'
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" class="icon" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
$$('[data-icon]').forEach(el => {
  if (el.classList.contains('badge-icon')) el.innerHTML = icon(el.dataset.icon);
  else el.outerHTML = icon(el.dataset.icon);
});
const pad = value => String(value).padStart(2,'0');
const photo = (id, index) => 'assets/bai-' + id + '/' + media[id-1][index][0];

// Tính lại tỉ lệ từ chính tệp ảnh, kể cả khi thay ảnh trong thư mục assets.
document.addEventListener('load', event => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement) || !img.naturalHeight) return;
  const ratio = img.naturalWidth / img.naturalHeight;
  if (img.id === 'large') {
    viewer.style.setProperty('--ratio',ratio);
    viewer.classList.toggle('portrait',ratio < 1);
    return;
  }
  const frame = img.closest('.thumb, .sample');
  if (frame) frame.style.setProperty('--ratio', ratio);
}, true);

// Dùng kích thước gốc để giữ chỗ khi ảnh tải chậm.
function evidenceRows(p) {
  const photos = media[p.id-1].map(([,alt,w,h],i) => {
    // Ảnh sản phẩm khổ dọc ở bài 5 được trình bày riêng trong phần nội dung.
    if (p.id===5 && i===3) return '';
    return `<button type="button" class="thumb" data-show="${p.id}:${i}" style="--ratio:${w/h}" aria-label="Phóng to ảnh ${i+1} · ${alt}">
      <img src="${photo(p.id,i)}" alt="${alt}" width="${w}" height="${h}" loading="lazy" decoding="async">
      <span class="thumb-label"><span><b>${pad(i+1)}</b> ${alt}</span>${icon('zoom')}</span>
    </button>`;
  }).filter(Boolean);
  const rows = [];
  while (photos.length) {
    const count = p.rows?.[rows.length] || 1;
    rows.push(`<div class="photo-row">${photos.splice(0,count).join('')}</div>`);
  }
  return rows.join('');
}

const reportFile = id => 'bao-cao/bai-' + id + '.pdf';
const topics = ['Quản lý dữ liệu','Nghiên cứu học thuật','Kinh tế vi mô','Làm việc nhóm','Infographic','Liêm chính học thuật'];
const docNames = ['Bài 1.pdf','bài 2.pdf và bài 2.docx','bài 3.docx','bài 4.docx','bài 5.docx','bài 6.docx'];
const labels = ['Tóm tắt nhanh','Chủ đề nghiên cứu','Bài toán thực hành','Tóm tắt dự án','Sản phẩm số','Chủ đề thực hành'];
function renderProject(p) {
  const {id}=p, next=id<6?id+1:0;
  return `<article id="bai-${id}" class="report" data-id="${id}" tabindex="-1" aria-labelledby="title-${id}">
    <div class="print-author">Mai Nhật Linh · 26052085 · TCNH5 – QH-2026-E (K71)</div>
    <div class="report-title">
      <span class="lesson-number" aria-hidden="true">${id}</span>
      <h3 id="title-${id}">Bài tập ${id} – ${p.title}</h3>
    </div>
    <div class="tags" aria-label="Chủ đề và công cụ">${[topics[id-1],...p.tools].map(t=>`<span>${t}</span>`).join('')}</div>
    <h4>${labels[id-1]}</h4>
    <p class="brief">${p.summary}</p>
    <h4>Mục tiêu bài tập</h4>
    <ul class="targets plain">${p.goals.map(t=>`<li>${t}</li>`).join('')}</ul>
    <h4>${id===5?'Quy trình sáng tạo nội dung':'Quy trình thực hiện'}</h4>
    <ol class="process plain">${p.steps.map((t,i)=>`<li><span aria-hidden="true">${i+1}</span><div>${t}</div></li>`).join('')}</ol>
    <div class="work-content">${p.body}</div>
    <h4>Phân tích kết quả</h4>
    <p>${p.analysis}</p>
    <h4>Tự đánh giá</h4>
    <div class="assessment">
      <div><h5>${icon('check')}Điểm tốt</h5><p>${p.strength}</p></div>
      <div><h5>${icon('target')}Điểm cần cải thiện</h5><p>${p.limit}</p></div>
      <div><h5>${icon('spark')}Bài học rút ra</h5><p>${p.lesson}</p></div>
    </div>
    <h4>${[3,5,6].includes(id)?'Liêm chính học thuật và sử dụng AI':'Liêm chính học thuật'}</h4>
    <div class="credit">
      <p>${p.integrity}</p>
      <p><strong>Tài liệu gốc</strong> ${docNames[id-1]} · ${p.task} · ${p.chapter}</p>
    </div>
    <div class="evidence-block">
      <h4>Ảnh minh chứng thực hành</h4>
      <p>${p.product}</p>
      <div class="report-images">${evidenceRows(p)}</div>
    </div>
    <div class="article-foot">
      <a class="button pdf-btn" href="${reportFile(id)}" download="Mai-Nhat-Linh-Bai-${id}.pdf">${icon('download')} Tải báo cáo bài ${id} (PDF)</a>
      <button class="more print-button" type="button" data-print="${id}">${icon('print')} In bài ${id}</button>
      ${next ? `<a class="more next-lesson" href="#bai-${next}">Bài ${next} ${icon('right')}</a>`
        : `<button class="more next-lesson" type="button" data-dismiss-lesson>Đóng bài ${icon('x')}</button>`}
    </div>
  </article>`;
}

// Sáu thẻ tóm tắt. Toàn bộ diện tích thẻ đều mở được bài.
$('#projects').innerHTML = projects.map(p=>`
  <li>
    <article class="card project-card ${p.color}">
      <div class="card-head"><span class="badge-icon">${icon(p.icon)}</span><span>Nhiệm vụ ${pad(p.id)}</span></div>
      <h3>${p.short}</h3><p>${p.preview}</p>
      <a class="more" href="#bai-${p.id}" aria-haspopup="dialog" aria-controls="project" aria-label="Xem chi tiết bài ${p.id} – ${p.short}">Xem chi tiết ${icon('right')}</a>
    </article>
  </li>`).join('');

$('#gallery').innerHTML = projects.map(p => `
  <article class="exhibit card ${p.color}">
    <div class="preview ${p.layout || ''}">
      ${[p.cover,...(p.samples || [])].map(i=>`
        <button class="sample" data-show="${p.id}:${i}" aria-label="Mở ảnh ${i+1} của bài ${p.id}">
          <img src="${photo(p.id,i)}" alt="${media[p.id-1][i][1]}" loading="lazy" decoding="async">
        </button>`).join('')}
    </div>
    <div class="album-info"><span class="kicker">Bài ${pad(p.id)}</span><span>${icon('image')} ${media[p.id-1].length} ảnh</span></div>
    <h3>${p.exhibit}</h3><p>${p.caption}</p>
    <button class="more" data-show="${p.id}:${p.cover}" aria-label="Xem chi tiết minh chứng bài ${p.id}">Xem chi tiết ${icon('right')}</button>
  </article>`).join('');

// Bảng và biểu đồ đọc cùng một danh sách trong du-an.js.
// Các vòng biểu diễn thứ tự của mức năng lực, không quy đổi thành điểm thi.
function renderSkills() {
  const board = $('#skill-board'), radar = $('#radar'), table = $('#skills');
  const insight = $('#skill-insight'), toggle = $('#skills-toggle');
  const levels = skills.map(skill => skillLevels.indexOf(skill.level) + 1);
  const counts = skillLevels.map((name,i) => ({
    name, count:levels.filter(n => n === i + 1).length
  })).filter(group => group.count).reverse();
  $('#skills-summary').innerHTML = `Qua ${projects.length} bài thực hành, em tự đánh giá ${counts.map(group =>
    `<strong>${group.count} năng lực</strong> ở mức ${group.name}`).join(' và ')}.`;

  table.innerHTML = comparison(['Năng lực số','Mô tả','Mức đạt được','Ứng dụng thực tế'],skills.map((s,i) => [
    `<button type="button" class="skill-select skill-title" data-skill="${i}" aria-controls="skill-insight">
      <span class="badge-icon ${s.color}">${icon(s.icon)}</span>${s.name}</button>`,
    s.description,
    `<span class="level ${s.level === 'Khá' ? 'good' : ''}">${s.level}</span>`,
    `${s.use} <a href="#bai-${s.project}" class="skill-evidence">Bài ${s.project} ${icon('right')}</a>`
  ]));
  table.querySelector('table').setAttribute('aria-labelledby','skills-title');
  const rows = [...table.querySelectorAll('tbody tr')];
  rows.forEach((row,i) => row.dataset.skill = i);
  $('#radar-scale').innerHTML = skillLevels.map((label,i) =>
    `<li><span>${i+1}</span>${label}</li>`).join('');

  // Tám trục, bắt đầu ở vị trí 12 giờ và đi theo chiều kim đồng hồ.
  const radius = 162, step = Math.PI * 2 / skills.length;
  function point(i,level) {
    const r = radius * level / skillLevels.length;
    return [280 + Math.sin(i*step)*r, 224 - Math.cos(i*step)*r].map(n=>Number(n.toFixed(2)));
  }
  const polygon = points => points.map(p=>p.join(',')).join(' ');
  const vertices = levels.map((level,i)=>point(i,level));
  const rings = skillLevels.map((_,n)=>
    `<polygon class="radar-ring" points="${polygon(skills.map((s,i)=>point(i,n+1)))}"/>`);
  const spokes = skills.map((_,i)=>{
    const [x,y] = point(i,skillLevels.length);
    return `<line x1="280" y1="224" x2="${x}" y2="${y}"/>`;
  });
  const ticks = skillLevels.map((_,i)=>{
    const [x,y] = point(.5,(i+1)*Math.cos(step/2));
    return `<text x="${x}" y="${y}" dy=".35em">${i+1}</text>`;
  });
  const dots = vertices.map(([x,y],i)=>`
    <g class="radar-point" data-skill="${i}" transform="translate(${x} ${y})">
      <circle r="22" fill="transparent"/>
      <circle r="16" class="halo"/>
      <circle r="7.5" class="node"/>
    </g>`);
  radar.innerHTML = `
    <svg viewBox="0 0 560 448" role="img" aria-labelledby="radar-title radar-desc">
      <title id="radar-title">Biểu đồ mạng nhện về ${skills.length} năng lực số</title>
      <desc id="radar-desc">${skills.map(s=>s.name+' ở mức '+s.level).join('. ')}.</desc>
      <defs>
        <linearGradient id="radar-fill" x1="0" y1="0" x2=".88" y2="1">
          <stop stop-color="#ff94ba" stop-opacity=".5"/>
          <stop offset=".55" stop-color="#ef6097" stop-opacity=".34"/>
          <stop offset="1" stop-color="#e456a3" stop-opacity=".44"/>
        </linearGradient>
      </defs>
      <g class="radar-grid">${rings.join('')}${spokes.join('')}</g>
      <polygon class="radar-shape" fill="url(#radar-fill)" points="${polygon(vertices)}"/>
      <line id="radar-ray" x1="280" y1="224"/>
      <circle cx="280" cy="224" r="3.5" fill="#9f1e53"/>
      <g class="radar-ticks">${ticks.join('')}</g>
      ${dots.join('')}
    </svg>
    ${skills.map((s,i)=>`<button class="radar-label" type="button" data-skill="${i}" aria-controls="skill-insight"
       aria-label="${s.name}, ${s.level}">${s.axis}</button>`).join('')}`;

  function selectSkill(i) {
    const s = skills[i], [x,y] = vertices[i];
    $('#radar-ray').setAttribute('x2',x);
    $('#radar-ray').setAttribute('y2',y);
    board.querySelectorAll('[data-skill]').forEach(el=>{
      const active = Number(el.dataset.skill) === i;
      el.classList.toggle('is-current',active);
      if (el.matches('button')) el.setAttribute('aria-pressed',String(active));
    });
    insight.innerHTML = `
      <div>
        <h4>${s.name} <span class="level ${s.level === 'Khá' ? 'good' : ''}">${s.level}</span></h4>
        <p>${s.evidence}</p>
      </div>
      <a class="button outlined" href="#bai-${s.project}">Xem bài ${s.project} ${icon('right')}</a>`;
  }
  board.addEventListener('click',event=>{
    const target = event.target.closest('[data-skill]');
    if (!target || board.classList.contains('show-details')) return;
    selectSkill(Number(target.dataset.skill));
    const box = insight.getBoundingClientRect();
    if (box.top < $('#topbar').offsetHeight || box.bottom > innerHeight) {
      insight.scrollIntoView({block:'nearest'});
    }
  });
  toggle.addEventListener('click',()=>{
    const full = board.classList.toggle('show-details');
    toggle.setAttribute('aria-pressed',String(full));
    toggle.innerHTML = full ? icon('radar')+'Biểu đồ' : icon('table')+'Bảng chi tiết';
    $('#skill-view-title').innerHTML = full ? icon('table')+'Bảng chi tiết' : icon('radar')+'Biểu đồ mạng nhện';
    table.querySelectorAll('.skill-select').forEach(button=>button.disabled=full);
  });
  selectSkill(0);
}
renderSkills();

// Mở một bài theo liên kết riêng. Chỉ tạo phần nội dung khi có người chọn bài.
const project = $('#project'), reports = $('#reports');
const viewer = $('#viewer'), contact = $('#contact');
let opener = null, returnY = null;
function openLesson(id) {
  const p = projects[id-1];
  $('video').pause();
  reports.innerHTML = renderProject(p);
  project.setAttribute('aria-labelledby','title-'+id);
  $('#chapter').innerHTML = `${icon(p.icon)}<span>Chương ${pad(id)}<span class="task-ref">${p.task}</span></span>`;
  const prev = $('#lesson-prev'), next = $('#lesson-next');
  prev.hidden = id === 1;
  next.hidden = id === projects.length;
  prev.href = '#bai-'+Math.max(1,id-1);
  next.href = '#bai-'+Math.min(projects.length,id+1);
  if(!project.open) project.showModal();
  project.scrollTop = 0;
  project.querySelector('[data-close]').focus({preventScroll:true});
}
function syncLesson() {
  if(viewer.open) viewer.close();
  if(contact.open) contact.close();
  const match = /^#bai-([1-6])$/.exec(location.hash);
  if(match) {
    openLesson(Number(match[1]));
  } else if(project.open) {
    project.close();
    reports.replaceChildren();
    project.removeAttribute('aria-labelledby');
    if(returnY !== null) {
      window.scrollTo({top:returnY,behavior:'instant'});
      returnY=null;
    }
    if(opener?.isConnected) opener.focus({preventScroll:true});
    opener=null;
  }
}
function dismissLesson() {
  if(history.state?.fromPortfolio) {
    returnY=history.state.scrollY;
    history.back();
  } else {
    history.replaceState(null,'','#du-an');
    syncLesson();
    $('#du-an').scrollIntoView({behavior:'instant'});
  }
}
document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#bai-"]');
  if(!link || !/^#bai-[1-6]$/.test(link.hash) || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if(project.open) {
    history.replaceState(history.state,'',link.hash);
  } else {
    opener=link;
    history.pushState({fromPortfolio:true,scrollY:window.scrollY},'',link.hash);
  }
  syncLesson();
});
window.addEventListener('hashchange',syncLesson);
project.addEventListener('cancel',e=>{e.preventDefault();dismissLesson()});
$$('dialog').forEach(d=>{
  const dismiss=()=>d===project?dismissLesson():d.close();
  d.querySelector('[data-close]').addEventListener('click',dismiss);
  d.addEventListener('click',e=>{
    if(e.target!==d) return;
    const b=d.getBoundingClientRect();
    if(e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom) dismiss();
  });
});
syncLesson();

// Chờ tải đủ ảnh trước khi in bài đang đọc.
reports.addEventListener('click',async e=>{
  if(e.target.closest('[data-dismiss-lesson]')) {dismissLesson();return;}
  const button=e.target.closest('[data-print]');
  if(!button) return;
  const card=button.closest('.report');
  await Promise.all([...card.querySelectorAll('img')].map(img=>{
    img.loading='eager';
    return img.decode().catch(()=>null);
  }));
  if(project.open && card.isConnected) window.print();
});

// Trình xem ảnh có thu phóng, phím mũi tên, vuốt trên điện thoại và tải tệp gốc của trang.
let album=1, current=0;
function zoom(value) {
  viewer.classList.toggle('zoomed',value);
  const zoomButton = $('#zoom');
  zoomButton.innerHTML=icon(value?'shrink':'zoom');
  zoomButton.title=value?'Thu nhỏ ảnh':'Phóng to ảnh';
  zoomButton.setAttribute('aria-label',zoomButton.title);
  $('.canvas').scrollTo(0,0);
}
function slide(index) {
  const pictures=media[album-1];
  current=(index+pictures.length)%pictures.length;
  const [file, text]=pictures[current], url=photo(album,current);
  zoom(false);
  $('#large').src=url;
  $('#large').alt=text;
  $('#image-title').textContent=projects[album-1].exhibit;
  $('#caption').textContent=text;
  $('#number').textContent='Bài '+pad(album)+' · Ảnh '+(current+1)+' / '+pictures.length;
  $('#download').href=url;
  $('#download').download='Bai-'+album+'-'+file;
}
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-show]');
  if(!button) return;
  const [id,index]=button.dataset.show.split(':').map(Number);
  album=id;
  $('video').pause();
  slide(index);
  viewer.showModal();
});
$('#prev').onclick=()=>slide(current-1);
$('#next').onclick=()=>slide(current+1);
viewer.addEventListener('keydown',e=>{
  if(viewer.classList.contains('zoomed')) return;
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();
    slide(current+(e.key==='ArrowLeft'?-1:1));
  }
});
$('#zoom').onclick=()=>zoom(!viewer.classList.contains('zoomed'));
$('.canvas').onclick=$('#zoom').onclick;
let touchStart;
$('.canvas').addEventListener('touchstart',e=>{
  touchStart=e.touches.length===1 ? e.touches[0] : null;
},{passive:true});
$('.canvas').addEventListener('touchend',e=>{
  if(!touchStart||viewer.classList.contains('zoomed')) return;
  const dx=e.changedTouches[0].clientX-touchStart.clientX,dy=e.changedTouches[0].clientY-touchStart.clientY;
  if(Math.abs(dx)>65 && Math.abs(dx)>1.5*Math.abs(dy)) slide(current+(dx<0?1:-1));
  touchStart=null;
},{passive:true});

// Hộp liên hệ và chức năng sao chép khi mở từ máy cá nhân.
$('[data-contact]').onclick=()=>{
  $('video').pause();
  $('#contact .status').textContent='';
  contact.showModal();
};
$('#copy').onclick=async()=>{
  const target=$('.mail-row>span');
  try{
    await navigator.clipboard.writeText(target.textContent);
    $('.status').textContent='Đã sao chép địa chỉ email.';
  } catch {
    const selection=window.getSelection(),range=document.createRange();
    range.selectNodeContents(target);selection.removeAllRanges();selection.addRange(range);
    $('.status').textContent='Đã chọn email. Hãy dùng lệnh Sao chép.';
  }
};

// Thanh điều hướng thu gọn trên điện thoại.
const menu=$('#menu'), toggle=$('.menu-toggle');
function changeMenu(open) {
  menu.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Đóng trình đơn':'Mở trình đơn');
  toggle.innerHTML=icon(open?'x':'menu');
}
toggle.onclick=()=>changeMenu(!menu.classList.contains('open'));
document.addEventListener('click',e=>{
  if(menu.classList.contains('open')&&!e.composedPath().includes(toggle)) changeMenu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.classList.contains('open')){changeMenu(false);toggle.focus()}
});
window.matchMedia('(max-width:1020px)').addEventListener('change',()=>changeMenu(false));

// Theo dõi mục hiện tại, chỉ cập nhật một lần mỗi khung khi cuộn.
const navLinks=$$('#menu a'), sections=navLinks.map(a=>$(a.hash));
let pending=false;
function markSection() {
  const y=window.scrollY, edge=$('#topbar').offsetHeight+Math.min(175,innerHeight*.24);
  let index=0;
  sections.forEach((el,i)=>{if(el.getBoundingClientRect().top<=edge) index=i});
  if(y+innerHeight>=document.documentElement.scrollHeight-2) index=sections.length-1;
  navLinks.forEach((link,i)=>{
    if(i===index) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
  $('.return').hidden=y<520;
  pending=false;
}
function onScroll(){
  if(!pending){pending=true;requestAnimationFrame(markSection)}
}
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',onScroll);
markSection();
