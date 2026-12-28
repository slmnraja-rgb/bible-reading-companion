import { useState } from 'react';
import { Share2, Download, Image as ImageIcon } from 'lucide-react';

function makePromiseImage({ verse, reference, language }) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 0, 1350);
  gradient.addColorStop(0, '#182f46');
  gradient.addColorStop(0.48, '#537b82');
  gradient.addColorStop(0.72, '#e3a66e');
  gradient.addColorStop(1, '#f1d3a0');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1080, 1350);

  // A peaceful sunrise landscape, drawn locally so image sharing works offline.
  ctx.fillStyle = 'rgba(255,220,155,0.9)';
  ctx.beginPath(); ctx.arc(810, 330, 125, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#6b8178';
  ctx.beginPath(); ctx.moveTo(0, 790); ctx.quadraticCurveTo(260, 520, 520, 780); ctx.quadraticCurveTo(760, 560, 1080, 760); ctx.lineTo(1080, 1350); ctx.lineTo(0, 1350); ctx.fill();
  ctx.fillStyle = '#304f4b';
  ctx.beginPath(); ctx.moveTo(0, 900); ctx.quadraticCurveTo(300, 700, 570, 910); ctx.quadraticCurveTo(820, 720, 1080, 900); ctx.lineTo(1080, 1350); ctx.lineTo(0, 1350); ctx.fill();
  ctx.fillStyle = 'rgba(16,39,43,0.28)';
  ctx.fillRect(0, 0, 1080, 1350);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f9e7c5';
  ctx.font = '600 30px Arial, sans-serif';
  ctx.letterSpacing = '5px';
  ctx.fillText(language === 'ta' ? 'இன்றைய வேதாகம வாக்குத்தத்தம்' : 'TODAY’S BIBLE PROMISE', 540, 170);
  ctx.letterSpacing = '0px';

  const family = language === 'ta' ? '"Noto Sans Tamil", "Latha", sans-serif' : 'Georgia, serif';
  let fontSize = language === 'ta' ? 53 : 62;
  const maxWidth = 850;
  const maxLines = 9;
  const wrap = (size) => {
    ctx.font = `500 ${size}px ${family}`;
    const words = verse.trim().split(/\\s+/);
    const lines = [];
    let line = '';
    for (const word of words) {
      const test = line ? line + ' ' + word : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line); line = word;
      } else line = test;
    }
    if (line) lines.push(line);
    return lines;
  };
  let lines = wrap(fontSize);
  while (lines.length > maxLines && fontSize > 38) { fontSize -= 2; lines = wrap(fontSize); }
  ctx.font = `500 ${fontSize}px ${family}`;
  ctx.fillStyle = '#fffaf0';
  ctx.shadowColor = 'rgba(0,0,0,0.35)';
  ctx.shadowBlur = 12;
  const lineHeight = Math.round(fontSize * 1.55);
  const startY = 625 - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((line, index) => ctx.fillText(line, 540, startY + index * lineHeight, maxWidth));
  ctx.shadowBlur = 0;

  ctx.fillStyle = '#ffe0a8';
  ctx.font = 'bold 42px Georgia, serif';
  ctx.fillText(reference, 540, 1050, 900);
  ctx.fillStyle = 'rgba(255,250,240,0.92)';
  ctx.fillRect(260, 1110, 560, 2);
  ctx.font = '600 28px Arial, sans-serif';
  ctx.fillText('BIBLE READING COMPANION', 540, 1180);
  ctx.font = '24px Arial, sans-serif';
  ctx.fillStyle = '#f8e8d1';
  ctx.fillText('Share God’s promise today', 540, 1230);
  return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Could not create the image.')), 'image/png'));
}

export default function DailyPromiseShare({ promise, language }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const tamil = language === 'ta';
  const verse = tamil
    ? (promise?.verse_ta || 'உம்முடைய வசனம் என் கால்களுக்குத் தீபமும், என் பாதைக்கு வெளிச்சமுமாயிருக்கிறது.')
    : (promise?.verse_en || 'Your word is a lamp unto my feet, and a light unto my path.');
  const reference = promise?.reference || 'Psalm 119:105';

  async function createImage() {
    return makePromiseImage({ verse, reference, language });
  }
  async function sharePromise() {
    setBusy(true); setMessage('');
    try {
      const blob = await createImage();
      const file = new File([blob], 'daily-bible-promise.png', { type: 'image/png' });
      if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
        await navigator.share({ files: [file], title: reference, text: reference + ' — Bible Reading Companion' });
      } else {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url; link.download = 'daily-bible-promise.png'; link.click();
        URL.revokeObjectURL(url);
        setMessage(tamil ? 'படம் பதிவிறக்கப்பட்டது. அதை WhatsApp-ல் பகிரலாம்.' : 'Image downloaded. You can now share it on WhatsApp.');
      }
    } catch (error) {
      if (error?.name !== 'AbortError') setMessage(tamil ? 'பகிர முடியவில்லை. மீண்டும் முயற்சிக்கவும்.' : 'Could not share the image. Please try again.');
    } finally { setBusy(false); }
  }
  async function downloadImage() {
    setBusy(true); setMessage('');
    try {
      const blob = await createImage();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url; link.download = 'daily-bible-promise.png'; link.click();
      URL.revokeObjectURL(url);
      setMessage(tamil ? 'வாக்குத்தத்தப் படம் பதிவிறக்கப்பட்டது.' : 'Promise image downloaded.');
    } catch {
      setMessage(tamil ? 'படத்தை உருவாக்க முடியவில்லை.' : 'Could not create the image.');
    } finally { setBusy(false); }
  }

  return <div className="promise-share-panel">
    <div className="promise-share-copy">
      <div className="promise-share-icon"><ImageIcon size={20}/></div>
      <div>
        <h3>{tamil ? 'இன்றைய வாக்குத்தத்தத்தைப் பகிருங்கள்' : 'Share today’s promise'}</h3>
        <p>{tamil ? 'அழகான படமாக உருவாக்கி WhatsApp மற்றும் பிற செயலிகளில் பகிரலாம்.' : 'Create a beautiful verse image to share on WhatsApp and other apps.'}</p>
      </div>
    </div>
    <div className="promise-share-actions">
      <button type="button" className="primary-btn compact" onClick={sharePromise} disabled={busy}><Share2 size={17}/>{busy ? (tamil ? 'உருவாக்குகிறது…' : 'Preparing…') : (tamil ? 'பகிரவும்' : 'Share')}</button>
      <button type="button" className="text-btn" onClick={downloadImage} disabled={busy}><Download size={17}/>{tamil ? 'படத்தைப் பதிவிறக்கு' : 'Download image'}</button>
    </div>
    {message && <p className="promise-share-message" role="status">{message}</p>}
  </div>;
}
