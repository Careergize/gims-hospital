
const LOGO_SRC = '/gims-logo.png';
const HR_EMAIL = 'hr@gimshealth.org';
const BRAND_BLUE = '#0088CC';
const BRAND_DEEP = '#0B63A7';
const BRAND_CORAL = '#E85D56';
const STYLE_ID = 'gims-job-poster-styles';

let activePoster = null;

const posterStyles = `
  .gims-poster-backdrop {
    position: fixed;
    inset: 0;
    z-index: 1000;
    display: grid;
    place-items: center;
    padding: 20px;
    background: rgba(8, 28, 44, .72);
    overflow: auto;
  }

  .gims-poster-dialog {
    position: relative;
    display: flex;
    flex-direction: column;
    width: min(100%, 900px);
    max-height: min(900px, calc(100dvh - 40px));
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, .24);
    border-radius: 18px;
    background: #fff;
    color: #1e293b;
    box-shadow: 0 28px 100px rgba(2, 27, 46, .38);
    font-family: Arial, Helvetica, sans-serif;
  }

  .gims-poster-dialog:focus { outline: none; }
  .gims-poster-dialog * { box-sizing: border-box; }

  .gims-poster-dialog-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 18px;
    padding: 22px 24px 18px;
    border-bottom: 1px solid #dfe8ef;
  }

  .gims-poster-dialog-header h2 {
    margin: 0;
    color: #0B63A7;
    font-size: 22px;
    line-height: 1.15;
  }

  .gims-poster-dialog-header p {
    margin: 6px 0 0;
    color: #627083;
    font-size: 12px;
    line-height: 1.45;
  }

  .gims-poster-close {
    display: inline-grid;
    flex: 0 0 auto;
    place-items: center;
    width: 36px;
    height: 36px;
    border: 1px solid #dfe8ef;
    border-radius: 50%;
    background: #fff;
    color: #0B63A7;
    font: 700 22px/1 Arial, Helvetica, sans-serif;
    cursor: pointer;
  }

  .gims-poster-close:hover,
  .gims-poster-close:focus-visible { background: #effaff; }

  .gims-poster-dialog-body {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(270px, 330px);
    gap: 24px;
    min-height: 0;
    padding: 22px 24px 24px;
    overflow: auto;
  }

  .gims-poster-preview-wrap {
    display: flex;
    min-width: 0;
    min-height: 360px;
    align-items: center;
    justify-content: center;
    padding: 14px;
    border: 1px solid #dfe8ef;
    background: #f8fafc;
  }

  .gims-poster-preview {
    display: block;
    width: min(100%, 540px);
    height: auto;
    max-height: 58dvh;
    object-fit: contain;
    object-position: center;
    background: #fff;
    box-shadow: 0 14px 34px rgba(13, 53, 80, .14);
  }

  .gims-poster-preview[hidden] { display: none; }

  .gims-poster-preview-status {
    margin: 0;
    color: #627083;
    font-size: 13px;
    line-height: 1.55;
    text-align: center;
  }

  .gims-poster-preview-status[data-state="error"] { color: #b44640; }

  .gims-poster-actions {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 11px;
  }

  .gims-poster-actions h3 {
    margin: 0 0 2px;
    color: #1e293b;
    font-size: 14px;
    line-height: 1.3;
  }

  .gims-poster-actions-note {
    margin: 0 0 5px;
    color: #627083;
    font-size: 11px;
    line-height: 1.5;
  }

  .gims-poster-button {
    display: inline-flex;
    min-height: 42px;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    padding: 10px 14px;
    border: 1px solid #dfe8ef;
    border-radius: 5px;
    background: #fff;
    color: #0B63A7;
    font: 700 12px/1.25 Arial, Helvetica, sans-serif;
    text-align: center;
    cursor: pointer;
    transition: background .18s ease, border-color .18s ease, transform .18s ease;
  }

  .gims-poster-button:hover:not(:disabled),
  .gims-poster-button:focus-visible:not(:disabled) {
    border-color: #0088CC;
    background: #effaff;
    transform: translateY(-1px);
  }

  .gims-poster-button:disabled { cursor: not-allowed; opacity: .48; }
  .gims-poster-button--primary { border-color: #0088CC; background: #0088CC; color: #fff; }
  .gims-poster-button--primary:hover:not(:disabled),
  .gims-poster-button--primary:focus-visible:not(:disabled) { border-color: #0B63A7; background: #0B63A7; }
  .gims-poster-button--whatsapp { border-color: #b9decf; color: #14754f; }
  .gims-poster-button--facebook { border-color: #c4d8ee; color: #255da0; }
  .gims-poster-button--instagram { border-color: #e3cad8; color: #a13e70; }

  .gims-poster-status {
    min-height: 37px;
    margin: 2px 0 0;
    padding: 9px 10px;
    border-left: 3px solid #0088CC;
    background: #effaff;
    color: #31566c;
    font-size: 11px;
    line-height: 1.45;
  }

  .gims-poster-status[data-state="error"] { border-left-color: #E85D56; background: #fff5f3; color: #963f3a; }

  .gims-poster-dialog-footnote {
    margin: 0;
    padding-top: 6px;
    border-top: 1px solid #dfe8ef;
    color: #627083;
    font-size: 10px;
    line-height: 1.5;
  }

  /* This is the real export node. It stays display:block and is positioned offscreen so html-to-image can lay it out. */
  .gims-job-poster-export {
    display: block;
    position: absolute;
    top: 0;
    left: -100000px;
    width: 1080px;
    min-height: 1350px;
    height: auto;
    overflow: visible;
    box-sizing: border-box;
    padding: 76px 84px 68px;
    background: #fff;
    color: #1e293b;
    font-family: Arial, Helvetica, sans-serif;
  }

  .gims-job-poster-export * { box-sizing: border-box; }

  .gims-job-poster-export::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: 18px;
    background: linear-gradient(90deg, #0B63A7 0 68%, #E85D56 68% 100%);
  }

  .gims-job-poster-export::after {
    content: '';
    position: absolute;
    right: -170px;
    bottom: -220px;
    width: 620px;
    height: 620px;
    border: 2px solid rgba(0, 136, 204, .09);
    border-radius: 50%;
    box-shadow: 0 0 0 28px rgba(232, 93, 86, .035), 0 0 0 58px rgba(0, 136, 204, .025);
    pointer-events: none;
  }

  .gims-job-poster-export .poster-top,
  .gims-job-poster-export .poster-content,
  .gims-job-poster-export .poster-footer { position: relative; z-index: 1; }

  .gims-job-poster-export .poster-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 36px;
    padding-bottom: 54px;
    border-bottom: 1px solid #dfe8ef;
  }

  .gims-job-poster-export .poster-logo {
    display: block;
    width: 276px;
    height: auto;
    max-width: 100%;
    object-fit: contain;
    object-position: left center;
  }

  .gims-job-poster-export .poster-kicker {
    max-width: 280px;
    padding-top: 9px;
    color: #0B63A7;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: .15em;
    line-height: 1.35;
    text-align: right;
    text-transform: uppercase;
  }

  .gims-job-poster-export .poster-content {
    padding: 64px 0 60px;
  }

  .gims-job-poster-export .poster-heading-label {
    margin: 0 0 14px;
    color: #E85D56;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: .17em;
    line-height: 1.35;
    text-transform: uppercase;
  }

  .gims-job-poster-export h1 {
    max-width: 820px;
    margin: 0;
    color: #0B63A7;
    font-size: 72px;
    font-weight: 700;
    letter-spacing: -.045em;
    line-height: .99;
  }

  .gims-job-poster-export .poster-rule {
    width: 84px;
    height: 7px;
    margin: 31px 0 47px;
    background: #E85D56;
  }

  .gims-job-poster-export .poster-fields {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 42px;
    border-top: 1px solid #dfe8ef;
  }

  .gims-job-poster-export .poster-field {
    min-width: 0;
    padding: 24px 0 22px;
    border-bottom: 1px solid #dfe8ef;
  }

  .gims-job-poster-export .poster-field--wide { grid-column: 1 / -1; }

  .gims-job-poster-export .poster-field-label {
    display: block;
    margin-bottom: 9px;
    color: #627083;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: .1em;
    line-height: 1.35;
    text-transform: uppercase;
  }

  .gims-job-poster-export .poster-field-value {
    display: block;
    overflow-wrap: anywhere;
    word-break: break-word;
    color: #1e293b;
    font-size: 25px;
    font-weight: 700;
    line-height: 1.28;
    white-space: pre-wrap;
  }

  .gims-job-poster-export .poster-field--wide .poster-field-value {
    color: #31566c;
    font-size: 20px;
    font-weight: 400;
    line-height: 1.5;
  }

  .gims-job-poster-export .poster-footer {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
    gap: 34px;
    align-items: end;
    padding-top: 31px;
    border-top: 4px solid #0088CC;
  }

  .gims-job-poster-export .poster-cta-label {
    display: block;
    margin-bottom: 10px;
    color: #627083;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: .1em;
    line-height: 1.35;
    text-transform: uppercase;
  }

  .gims-job-poster-export .poster-email {
    display: block;
    overflow-wrap: anywhere;
    color: #0B63A7;
    font-size: 31px;
    font-weight: 700;
    line-height: 1.2;
  }

  .gims-job-poster-export .poster-url-label {
    display: block;
    margin-bottom: 8px;
    color: #627083;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: .09em;
    line-height: 1.35;
    text-transform: uppercase;
  }

  .gims-job-poster-export .poster-url {
    display: block;
    overflow-wrap: anywhere;
    word-break: break-word;
    color: #31566c;
    font-size: 16px;
    line-height: 1.45;
  }

  @media (max-width: 760px) {
    .gims-poster-backdrop { padding: 8px; }
    .gims-poster-dialog { max-height: calc(100dvh - 16px); border-radius: 13px; }
    .gims-poster-dialog-header { padding: 18px 17px 14px; }
    .gims-poster-dialog-body { grid-template-columns: 1fr; padding: 15px 17px 19px; }
    .gims-poster-preview-wrap { min-height: 230px; }
    .gims-poster-preview { max-height: 55dvh; }
  }
`;

function ensureStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = posterStyles;
  document.head.appendChild(style);
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function asJob(job = {}) {
  return {
    id: String(job.id ?? ''),
    jobRole: String(job.jobRole ?? ''),
    department: String(job.department ?? ''),
    yearsOfExperience: String(job.yearsOfExperience ?? ''),
    qualification: String(job.qualification ?? ''),
    jobLocation: String(job.jobLocation ?? ''),
    applicationNote: String(job.applicationNote ?? '')
  };
}

function publicJobUrl(job) {
  const origin = typeof window === 'undefined' ? '' : window.location.origin;
  return `${origin}/careers.php?job=${encodeURIComponent(job.id)}`;
}

function posterFileName(job) {
  const slug = job.id.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'opening';
  return `gims-job-${slug}.png`;
}

function shareText(job, jobUrl) {
  return [
    "GIMS Hospital / We're hiring",
    `Job Role: ${job.jobRole}`,
    `Department: ${job.department}`,
    `Years of Experience: ${job.yearsOfExperience}`,
    `Qualification: ${job.qualification}`,
    `Job Location: ${job.jobLocation}`,
    `Application Note: ${job.applicationNote}`,
    `Apply: ${HR_EMAIL}`,
    `View this public job: ${jobUrl}`
  ].join('\n');
}

function posterMarkup(job, jobUrl) {
  const fields = [
    ['Job Role', job.jobRole, ''],
    ['Department', job.department, ''],
    ['Years of Experience', job.yearsOfExperience, ''],
    ['Qualification', job.qualification, ''],
    ['Job Location', job.jobLocation, ''],
    ['Application Note', job.applicationNote, 'poster-field--wide']
  ];

  return `<div class="gims-job-poster-export" aria-hidden="true">
    <div class="poster-top">
      <img class="poster-logo" src="${escapeHtml(LOGO_SRC)}" alt="GIMS Hospital" />
      <div class="poster-kicker">Careers at GIMS Hospital</div>
    </div>
    <div class="poster-content">
      <p class="poster-heading-label">GIMS Hospital</p>
      <h1>We're hiring</h1>
      <div class="poster-rule" aria-hidden="true"></div>
      <div class="poster-fields">
        ${fields.map(([label, value, className]) => `<div class="poster-field ${className}">
          <span class="poster-field-label">${escapeHtml(label)}</span>
          <span class="poster-field-value">${escapeHtml(value)}</span>
        </div>`).join('')}
      </div>
    </div>
    <div class="poster-footer">
      <div>
        <span class="poster-cta-label">Apply by email</span>
        <span class="poster-email">${escapeHtml(HR_EMAIL)}</span>
      </div>
      <div>
        <span class="poster-url-label">Public job listing</span>
        <span class="poster-url">${escapeHtml(jobUrl)}</span>
      </div>
    </div>
  </div>`;
}

function waitForImageDecode(image) {
  if (!image) return Promise.resolve(false);
  const waitForLoad = image.complete && image.naturalWidth > 0
    ? Promise.resolve(true)
    : new Promise((resolve) => {
      let settled = false;
      const finish = (ok) => {
        if (settled) return;
        settled = true;
        image.removeEventListener('load', onLoad);
        image.removeEventListener('error', onError);
        resolve(ok);
      };
      const onLoad = () => finish(true);
      const onError = () => finish(false);
      image.addEventListener('load', onLoad, { once: true });
      image.addEventListener('error', onError, { once: true });
    });

  return waitForLoad.then(async (loaded) => {
    if (!loaded || typeof image.decode !== 'function') return loaded;
    try {
      await image.decode();
      return true;
    } catch {
      return image.naturalWidth > 0;
    }
  });
}

async function renderPng(exportNode) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas export is unavailable.');
  const fields = [...exportNode.querySelectorAll('.poster-field')].map(field => ({
    label: field.querySelector('.poster-field-label').textContent,
    value: field.querySelector('.poster-field-value').textContent
  }));
  const wrap = (value, width, font) => {
    ctx.font = font;
    const lines = [];
    for (const paragraph of String(value).split(/\r?\n/)) {
      let line = '';
      for (const word of paragraph.split(/\s+/).filter(Boolean)) {
        if (ctx.measureText(word).width > width) {
          if (line) { lines.push(line); line = ''; }
          for (const character of word) {
            if (line && ctx.measureText(line + character).width > width) { lines.push(line); line = ''; }
            line += character;
          }
        } else if (line && ctx.measureText(line + ' ' + word).width > width) {
          lines.push(line); line = word;
        } else line += (line ? ' ' : '') + word;
      }
      lines.push(line);
    }
    return lines;
  };
  const plans = [];
  const plan = (field, x, y, width, size = 30) => {
    const font = `${field.label === 'Job Role' ? '700' : '400'} ${size}px Arial, Helvetica, sans-serif`;
    const lines = wrap(field.value, width, font);
    const lineHeight = Math.ceil(size * 1.38);
    plans.push({ ...field, x, y, width, font, lines, lineHeight });
    return y + 35 + lines.length * lineHeight;
  };
  let y = plan(fields[0], 84, 360, 912, 54) + 46;
  y = Math.max(plan(fields[1],84,y,425), plan(fields[2],570,y,426)) + 42;
  y = plan(fields[3],84,y,912,28) + 42;
  y = plan(fields[4],84,y,912) + 42;
  y = plan(fields[5],84,y,912,26) + 60;
  const url = exportNode.querySelector('.poster-url').textContent;
  const urlLines = wrap(url,912,'20px Arial, Helvetica, sans-serif');
  const footerHeight = 110 + urlLines.length * 28;
  canvas.height = Math.max(1350, y + footerHeight + 86);
  const footerY = Math.max(y,canvas.height - footerHeight - 70);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0,0,1080,canvas.height);
  ctx.fillStyle = BRAND_DEEP; ctx.fillRect(0,0,760,18);
  ctx.fillStyle = BRAND_CORAL; ctx.fillRect(760,0,320,18);
  const logo = exportNode.querySelector('.poster-logo');
  if (!logo.naturalWidth) throw new Error('The GIMS logo could not be loaded.');
  ctx.drawImage(logo,84,70,390,390 * logo.naturalHeight / logo.naturalWidth);
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#627083'; ctx.font = '700 17px Arial, Helvetica, sans-serif';
  ctx.fillText('CAREERS AT GIMS HOSPITAL',84,244);
  ctx.fillStyle = BRAND_DEEP; ctx.font = '700 76px Arial, Helvetica, sans-serif';
  ctx.fillText("WE'RE HIRING",84,278);
  for (const field of plans) {
    ctx.fillStyle = '#627083'; ctx.font = '700 17px Arial, Helvetica, sans-serif';
    ctx.fillText(field.label.toUpperCase(),field.x,field.y);
    ctx.fillStyle = field.label === 'Job Role' ? BRAND_DEEP : '#1E293B'; ctx.font = field.font;
    field.lines.forEach((line,i) => ctx.fillText(line,field.x,field.y+34+i*field.lineHeight));
  }
  ctx.strokeStyle = '#D4E7EE';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(84,footerY-24);ctx.lineTo(996,footerY-24);ctx.stroke();
  ctx.fillStyle = '#627083';ctx.font = '700 17px Arial, Helvetica, sans-serif';ctx.fillText('APPLY ONLINE OR SEND YOUR CV TO',84,footerY);
  ctx.fillStyle = BRAND_DEEP;ctx.font = '700 38px Arial, Helvetica, sans-serif';ctx.fillText(HR_EMAIL,84,footerY+30);
  ctx.fillStyle = '#31566C';ctx.font = '20px Arial, Helvetica, sans-serif';urlLines.forEach((line,i)=>ctx.fillText(line,84,footerY+92+i*28));
  ctx.fillStyle = BRAND_DEEP;ctx.fillRect(0,canvas.height-14,760,14);ctx.fillStyle=BRAND_CORAL;ctx.fillRect(760,canvas.height-14,320,14);
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob ? resolve(blob) : reject(new Error('PNG export failed.')),'image/png'));
}

function canShareFile(file) {
  if (!file || typeof navigator === 'undefined' || typeof navigator.share !== 'function' || typeof navigator.canShare !== 'function') return false;
  try {
    return navigator.canShare({ files: [file] });
  } catch {
    return false;
  }
}

function setStatus(state, message, type = 'info') {
  if (!state.statusNode || state.closed) return;
  state.statusNode.textContent = message;
  state.statusNode.dataset.state = type;
}

function downloadPoster(state) {
  if (!state.objectUrl || !state.file) {
    setStatus(state, 'The poster is still preparing. Please try again when the preview is ready.', 'error');
    return false;
  }

  try {
    const link = document.createElement('a');
    link.href = state.objectUrl;
    link.download = state.file.name || posterFileName(state.job);
    link.rel = 'noopener';
    link.click();
    return true;
  } catch {
    setStatus(state, 'Your browser could not start the download. Use the preview menu to save the image instead.', 'error');
    return false;
  }
}

function copyText(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    return navigator.clipboard.writeText(text).catch(() => copyTextWithExecCommand(text));
  }

  return copyTextWithExecCommand(text);
}

function copyTextWithExecCommand(text) {
  return new Promise((resolve, reject) => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-10000px';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      if (!document.execCommand('copy')) throw new Error('copy-command-failed');
      resolve();
    } catch (error) {
      reject(error);
    } finally {
      textarea.remove();
    }
  });
}

function openOutbound(state, url, name) {
  try {
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (opened) {
      setStatus(state, `Opened ${name}. Review the details before sharing; nothing was posted automatically.`);
      return;
    }
  } catch {
    // The fallback below provides an actionable explanation for popup and iframe restrictions.
  }
  setStatus(state, `Your browser blocked ${name}. Use Download PNG or Copy caption + link, then open ${name} manually.`, 'error');
}

function shareFile(state, { fallbackMessage, title = 'Share poster' } = {}) {
  if (!state.file) {
    setStatus(state, 'The poster is still preparing. Please try again when the preview is ready.', 'error');
    return;
  }
  if (!canShareFile(state.file)) {
    downloadPoster(state);
    setStatus(state, fallbackMessage || 'Native file sharing is unavailable here. The poster was downloaded; open your preferred app manually.', 'info');
    return;
  }

  try {
    const result = navigator.share({
      files: [state.file],
      title,
      text: shareText(state.job, state.jobUrl)
    });
    Promise.resolve(result).then(() => {
      setStatus(state, 'Opened sharing options. Choose an installed app; no post or delivery is automatic.');
    }).catch((error) => {
      if (error && error.name === 'AbortError') {
        setStatus(state, 'Sharing canceled.');
        return;
      }
      downloadPoster(state);
      setStatus(state, 'Native sharing was unavailable in this frame. The poster was downloaded; open your preferred app manually.', 'error');
    });
  } catch {
    downloadPoster(state);
    setStatus(state, 'Native sharing is blocked by this browser or frame. The poster was downloaded; open your preferred app manually.', 'error');
  }
}

function closePoster(state) {
  if (!state || state.closed) return;
  state.closed = true;
  document.removeEventListener('keydown', state.onKeyDown, true);
  state.backdrop?.removeEventListener('click', state.onBackdropClick);
  if (state.objectUrl) URL.revokeObjectURL(state.objectUrl);
  state.objectUrl = '';
  state.file = null;
  state.exportNode?.remove();
  state.backdrop?.remove();
  if (state.previousBodyOverflow !== null) document.body.style.overflow = state.previousBodyOverflow;
  if (activePoster === state) activePoster = null;
  if (state.returnFocus && typeof state.returnFocus.focus === 'function' && document.contains(state.returnFocus)) {
    state.returnFocus.focus({ preventScroll: true });
  }
}

function focusableNodes(dialog) {
  return [...dialog.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')];
}

function createDialog(state) {
  const backdrop = document.createElement('div');
  backdrop.className = 'gims-poster-backdrop';
  backdrop.dataset.gimsJobPoster = 'true';
  backdrop.innerHTML = `<section class="gims-poster-dialog" role="dialog" aria-modal="true" aria-labelledby="gims-poster-title" aria-describedby="gims-poster-description" tabindex="-1">
    <header class="gims-poster-dialog-header">
      <div>
        <h2 id="gims-poster-title">Create a shareable job poster</h2>
        <p id="gims-poster-description">Preview the approved GIMS Hospital artwork, then choose a device sharing or downloading option.</p>
      </div>
      <button class="gims-poster-close" type="button" aria-label="Close job poster dialog">×</button>
    </header>
    <div class="gims-poster-dialog-body">
      <div class="gims-poster-preview-wrap" aria-busy="true">
        <p class="gims-poster-preview-status" data-state="info">Preparing poster…</p>
        <img class="gims-poster-preview" alt="" hidden />
      </div>
      <div class="gims-poster-actions">
        <h3>Share or download</h3>
        <p class="gims-poster-actions-note">The public job link and poster are prepared once when this window opens. Sharing opens your device or an external app; it does not publish to a Meta account.</p>
        <button class="gims-poster-button gims-poster-button--primary" type="button" data-poster-action="download" disabled>Download PNG</button>
        <button class="gims-poster-button" type="button" data-poster-action="share" disabled>Share poster</button>
        <button class="gims-poster-button" type="button" data-poster-action="copy" disabled>Copy caption + link</button>
        <button class="gims-poster-button gims-poster-button--whatsapp" type="button" data-poster-action="whatsapp">WhatsApp: share details + link</button>
        <button class="gims-poster-button gims-poster-button--facebook" type="button" data-poster-action="facebook">Facebook: share job link</button>
        <button class="gims-poster-button gims-poster-button--instagram" type="button" data-poster-action="instagram" disabled>Instagram: share poster</button>
        <p class="gims-poster-status" aria-live="polite" data-state="info">Preparing the PNG…</p>
        <p class="gims-poster-dialog-footnote">Instagram and other share-sheet targets depend on installed apps and browser support. Instagram cannot be targeted specifically by this tool; if native file sharing is unavailable, the poster downloads for manual sharing.</p>
      </div>
    </div>
  </section>`;

  const dialog = backdrop.querySelector('.gims-poster-dialog');
  const previewWrap = backdrop.querySelector('.gims-poster-preview-wrap');
  const preview = backdrop.querySelector('.gims-poster-preview');
  const previewStatus = backdrop.querySelector('.gims-poster-preview-status');
  const status = backdrop.querySelector('.gims-poster-status');
  const closeButton = backdrop.querySelector('.gims-poster-close');
  const buttons = [...backdrop.querySelectorAll('[data-poster-action]')];

  state.backdrop = backdrop;
  state.dialog = dialog;
  state.preview = preview;
  state.previewWrap = previewWrap;
  state.previewStatus = previewStatus;
  state.statusNode = status;

  const close = () => closePoster(state);
  closeButton.addEventListener('click', close);
  state.onBackdropClick = (event) => {
    if (event.target === backdrop) close();
  };
  backdrop.addEventListener('click', state.onBackdropClick);
  state.onKeyDown = (event) => {
    if (state.closed) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusables = focusableNodes(dialog);
    if (!focusables.length) {
      event.preventDefault();
      dialog.focus();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };
  document.addEventListener('keydown', state.onKeyDown, true);

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const action = button.dataset.posterAction;
      if (action === 'download') {
        if (downloadPoster(state)) setStatus(state, 'Download started.');
        return;
      }
      if (action === 'share') {
        shareFile(state);
        return;
      }
      if (action === 'copy') {
        copyText(shareText(state.job, state.jobUrl)).then(() => {
          setStatus(state, 'Caption and public job link copied.');
        }).catch(() => {
          setStatus(state, 'Copy is unavailable in this browser. Select the public job link from the poster or use Download PNG.', 'error');
        });
        return;
      }
      if (action === 'whatsapp') {
        openOutbound(state, `https://wa.me/?text=${encodeURIComponent(state.shareText)}`, 'WhatsApp');
        return;
      }
      if (action === 'facebook') {
        openOutbound(state, `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(state.jobUrl)}`, 'Facebook');
        return;
      }
      if (action === 'instagram') {
        shareFile(state, {
          title: 'GIMS Hospital job poster',
          fallbackMessage: 'Instagram sharing is not available in this browser. The poster was downloaded; open Instagram manually and add the PNG to your post or story.'
        });
      }
    });
  });

  state.returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  document.body.appendChild(backdrop);
  document.body.style.overflow = 'hidden';
  closeButton.focus({ preventScroll: true });
}

async function preparePoster(state) {
  const exportNode = document.createElement('div');
  exportNode.innerHTML = posterMarkup(state.job, state.jobUrl);
  state.exportNode = exportNode.firstElementChild;
  document.body.appendChild(state.exportNode);

  const logoReady = await waitForImageDecode(state.exportNode.querySelector('.poster-logo'));
  if (state.closed) {
    state.exportNode.remove();
    return;
  }
  if (!logoReady) setStatus(state, 'The logo could not be decoded, but the poster is still being prepared.', 'error');

  try {
    const blob = await renderPng(state.exportNode);
    if (state.closed) return;
    if (!blob) throw new Error('png-render-empty');
    const fileName = posterFileName(state.job);
    state.file = typeof File === 'function'
      ? new File([blob], fileName, { type: 'image/png', lastModified: Date.now() })
      : blob;
    state.objectUrl = URL.createObjectURL(blob);
    state.preview.src = state.objectUrl;
    state.preview.alt = `GIMS Hospital job poster for ${state.job.jobRole || 'this opening'}`;
    state.preview.hidden = false;
    state.previewStatus.hidden = true;
    state.previewWrap.setAttribute('aria-busy', 'false');
    state.buttons.forEach((button) => {
      button.disabled = false;
    });
    setStatus(state, 'Poster ready. Choose Download PNG or a sharing option.');
  } catch {
    if (state.closed) return;
    state.previewWrap.setAttribute('aria-busy', 'false');
    state.previewStatus.textContent = 'The poster could not be rendered in this browser. Try reloading, then use the job link or contact the site administrator.';
    state.previewStatus.dataset.state = 'error';
    setStatus(state, 'PNG generation is unavailable here. The external link buttons remain available.', 'error');
  } finally {
    state.exportNode?.remove();
    state.exportNode = null;
  }
}

/**
 * Open the approved GIMS Hospital job poster dialog.
 * @param {Object} job - Public job fields used on the poster.
 * @returns {{ close: Function, ready: Promise<void> }|null} A small controller for callers that need lifecycle access.
 */
export function openJobPoster(job) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return null;
  if (activePoster) closePoster(activePoster);

  ensureStyles();
  const normalizedJob = asJob(job);
  const state = {
    job: normalizedJob,
    jobUrl: publicJobUrl(normalizedJob),
    shareText: '',
    backdrop: null,
    dialog: null,
    preview: null,
    previewWrap: null,
    previewStatus: null,
    statusNode: null,
    exportNode: null,
    file: null,
    objectUrl: '',
    returnFocus: null,
    previousBodyOverflow: document.body.style.overflow,
    closed: false,
    buttons: [],
    onKeyDown: null,
    onBackdropClick: null
  };
  state.shareText = shareText(normalizedJob, state.jobUrl);
  activePoster = state;
  createDialog(state);
  state.buttons = [...state.backdrop.querySelectorAll('[data-poster-action]')];
  state.ready = preparePoster(state);
  return { close: () => closePoster(state), ready: state.ready };
}
