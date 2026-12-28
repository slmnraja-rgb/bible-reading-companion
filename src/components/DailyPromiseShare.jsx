import { useState } from 'react';
import { Share2, Download, Image as ImageIcon } from 'lucide-react';

const scenicPhotos = [
  'https://images.unsplash.com/photo-1762054050903-15f8bc828720?auto=format&fit=crop&w=1600&q=85',
  'https://images.unsplash.com/photo-1765749296887-bc68c0d2b96c?auto=format&fit=crop&w=1600&q=85',
  'https://images.unsplash.com/photo-1791370499325-304e2c29a7c5?auto=format&fit=crop&w=1600&q=85',
  'https://images.unsplash.com/photo-1787339398797-d4e37dd48249?auto=format&fit=crop&w=1600&q=85',
  'https://images.unsplash.com/photo-1758545893345-a0f995f2a809?auto=format&fit=crop&w=1600&q=85',
  'https://images.unsplash.com/photo-1754778805581-3d96b2cb18b9?auto=format&fit=crop&w=1600&q=85',
];
const photoCredits = [
  'Photo: Garry RY / Unsplash',
  'Photo: Andrea Caramello / Unsplash',
  'Photo: Zoshua Colah / Unsplash',
  'Photo: Mariola Grobelska / Unsplash',
  'Photo: Mark Ramirez / Unsplash',
  'Photo: Mario Amé / Unsplash',
];

async function makePromiseImage({ verse, reference, language, dayNumber }) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const scene = ((Number(dayNumber) || 1) - 1) % 6;
  const gradient = (a, b, c) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, a); g.addColorStop(0.58, b); g.addColorStop(1, c);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  };
  const path = (fill, points) => {
    ctx.fillStyle = fill; ctx.beginPath();
    points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.closePath(); ctx.fill();
  };
  if (scene === 0) {
    // Ocean and distant horizon
    gradient('#72b6d0','#e8c99b','#164e68');
    ctx.fillStyle='#ffe5ad';ctx.beginPath();ctx.arc(790,330,105,0,Math.PI*2);ctx.fill();
    path('#3c91aa',[[0,610],[1080,560],[1080,1350],[0,1350]]);
    for(let i=0;i<8;i++){ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,700+i*72);ctx.bezierCurveTo(260,650+i*72,700,760+i*72,1080,690+i*72);ctx.stroke();}
    path('#e7d1a6',[[0,1120],[260,1060],[520,1140],[820,1080],[1080,1120],[1080,1350],[0,1350]]);
  } else if (scene === 1) {
    // Open sky, soft clouds and rolling hills
    gradient('#4c83b4','#d9b8a0','#f3d6a2');
    ctx.fillStyle='rgba(255,239,198,.95)';ctx.beginPath();ctx.arc(810,350,112,0,Math.PI*2);ctx.fill();
    for(let i=0;i<5;i++){const x=90+i*220,y=400+(i%2)*90;ctx.fillStyle='rgba(255,255,255,.48)';ctx.beginPath();ctx.ellipse(x,y,95,24,0,0,Math.PI*2);ctx.ellipse(x+45,y-15,60,30,0,0,Math.PI*2);ctx.fill();}
    path('#829c78',[[0,850],[180,720],[390,830],[620,700],[850,820],[1080,710],[1080,1350],[0,1350]]);
    path('#456a52',[[0,1010],[280,850],[530,1000],[820,840],[1080,980],[1080,1350],[0,1350]]);
  } else if (scene === 2) {
    // Forest canopy and sunlit clearing
    gradient('#203f42','#668b68','#d2b77c');
    ctx.fillStyle='rgba(255,225,156,.8)';ctx.beginPath();ctx.arc(540,510,180,0,Math.PI*2);ctx.fill();
    for(let i=0;i<18;i++){const x=(i*173)%1120-20,y=250+(i%5)*75;ctx.fillStyle=i%2?'#315b45':'#47734f';ctx.beginPath();ctx.arc(x,y,100+(i%3)*20,0,Math.PI*2);ctx.fill();}
    path('#b6a06b',[[400,1350],[470,850],[540,690],[610,850],[700,1350]]);
    path('#294c3a',[[0,800],[250,720],[420,880],[0,1100]]);
    path('#294c3a',[[1080,760],[850,710],[700,900],[1080,1120]]);
  } else if (scene === 3) {
    // Colourful flower meadow
    gradient('#78b6d0','#d9d9a5','#507c50');
    ctx.fillStyle='#fff0bf';ctx.beginPath();ctx.arc(820,300,100,0,Math.PI*2);ctx.fill();
    path('#79a66b',[[0,760],[220,680],[470,790],[720,680],[1080,760],[1080,1350],[0,1350]]);
    for(let i=0;i<95;i++){const x=(i*137)%1080,y=790+((i*83)%520),r=7+(i%5)*2;ctx.strokeStyle='rgba(32,82,47,.8)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,y+10);ctx.lineTo(x-5,y+55);ctx.stroke();for(let p=0;p<5;p++){const a=p*Math.PI*2/5;ctx.fillStyle=['#f5c85b','#f28c8c','#f6e9d1','#d6a8df'][i%4];ctx.beginPath();ctx.arc(x+Math.cos(a)*r,y+Math.sin(a)*r,r*.75,0,Math.PI*2);ctx.fill();}ctx.fillStyle='#8b673d';ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fill();}
  } else if (scene === 4) {
    // Mountain lake
    gradient('#496d91','#b5c8c4','#d7c69e');
    ctx.fillStyle='#fff0c9';ctx.beginPath();ctx.arc(820,300,92,0,Math.PI*2);ctx.fill();
    path('#718b91',[[0,800],[250,390],[430,760],[680,330],[940,760],[1080,520],[1080,930],[0,930]]);
    path('#e0e4d7',[[180,505],[250,390],[315,510],[275,485],[250,455],[225,490]]);
    path('#dfe7dc',[[580,500],[680,330],[780,500],[715,465],[680,420],[645,470]]);
    path('#4d8995',[[0,850],[1080,850],[1080,1350],[0,1350]]);
    for(let i=0;i<7;i++){ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(80,930+i*55);ctx.lineTo(1000,920+i*55);ctx.stroke();}
  } else {
    // Waterfall and green valley
    gradient('#5d9eb0','#b9d6c8','#315f4b');
    path('#527d75',[[0,760],[180,520],[360,760],[540,490],[760,760],[930,530],[1080,740],[1080,1350],[0,1350]]);
    path('#d6eee7',[[480,500],[620,500],[650,930],[590,1050],[520,930]]);
    path('#f4fbf2',[[500,520],[600,520],[615,890],[570,970],[530,890]]);
    path('#2e6247',[[0,940],[240,790],[420,980],[0,1350]]);
    path('#28563e',[[1080,900],[820,790],[700,980],[1080,1350]]);
    for(let i=0;i<9;i++){ctx.strokeStyle='rgba(225,250,245,.35)';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(500+i*12,970);ctx.lineTo(490+i*15,1150);ctx.stroke();}
  }

  // Use real landscape photos when online; keep the illustrated scene above as an offline fallback.
  try {
    const photo = new Image();
    photo.crossOrigin = 'anonymous';
    photo.src = scenicPhotos[scene];
    await photo.decode();
    const scale = Math.max(w / photo.width, h / photo.height);
    const drawWidth = photo.width * scale;
    const drawHeight = photo.height * scale;
    ctx.drawImage(photo, (w - drawWidth) / 2, (h - drawHeight) / 2, drawWidth, drawHeight);
  } catch {
    // Keep the locally drawn scenery if the device is offline or the photo fails.
  }

  // Dark translucent veil keeps both English and Tamil text readable.
  const veil=ctx.createLinearGradient(0,0,0,h);
  veil.addColorStop(0,'rgba(9,28,36,.48)');veil.addColorStop(.42,'rgba(9,28,36,.36)');veil.addColorStop(1,'rgba(9,28,36,.72)');
  ctx.fillStyle=veil;ctx.fillRect(0,0,w,h);

  ctx.textAlign='center';ctx.fillStyle='#fff0ce';
  ctx.font='600 30px "Noto Sans Tamil", Arial, sans-serif';
  ctx.letterSpacing='4px';
  ctx.fillText(language==='ta'?'இன்றைய வேதாகம வாக்குத்தத்தம்':'TODAY’S BIBLE PROMISE',540,165,950);
  ctx.letterSpacing='0px';

  const family=language==='ta' ? '"Noto Sans Tamil","Latha",sans-serif' : 'Georgia,serif';
  let fontSize=language==='ta'?53:62;
  const maxWidth=850,maxLines=10;
  const wrap=(size)=>{
    ctx.font='500 '+size+'px '+family;
    const words=verse.trim().split(/\s+/);
    const lines=[];let line='';
    for(const word of words){const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word;}else line=test;}
    if(line)lines.push(line);return lines;
  };
  let lines=wrap(fontSize);
  while(lines.length>maxLines&&fontSize>36){fontSize-=2;lines=wrap(fontSize);}
  ctx.font='500 '+fontSize+'px '+family;ctx.fillStyle='#fffdf5';
  ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowBlur=14;
  const lineHeight=Math.round(fontSize*1.55);
  const startY=625-((lines.length-1)*lineHeight)/2;
  lines.forEach((line,index)=>ctx.fillText(line,540,startY+index*lineHeight,maxWidth));
  ctx.shadowBlur=0;
  ctx.fillStyle='#ffe2ad';ctx.font='bold 42px Georgia,serif';ctx.fillText(reference,540,1050,900);
  ctx.fillStyle='rgba(255,250,240,.9)';ctx.fillRect(260,1110,560,2);
  ctx.fillStyle='#fff8e9';ctx.font='600 28px Arial,sans-serif';ctx.fillText('BIBLE READING COMPANION',540,1180);
  ctx.font='24px Arial,sans-serif';ctx.fillStyle='#f8e8d1';ctx.fillText('Share God’s promise today',540,1230);
  ctx.font='16px Arial,sans-serif';ctx.fillStyle='rgba(255,248,233,.72)';ctx.fillText(photoCredits[scene],540,1280,900);
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Could not create the image.')),'image/png'));
}

export default function DailyPromiseShare({ promise, language, dayNumber }) {
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState('');
  const tamil=language==='ta';
  const verse=tamil?(promise?.verse_ta||'உம்முடைய வசனம் என் கால்களுக்குத் தீபமும், என் பாதைக்கு வெளிச்சமுமாயிருக்கிறது.'):(promise?.verse_en||'Your word is a lamp unto my feet, and a light unto my path.');
  const reference=promise?.reference||'Psalm 119:105';
  async function createImage(){return makePromiseImage({verse,reference,language,dayNumber});}
  async function sharePromise(){
    setBusy(true);setMessage('');
    try{
      const blob=await createImage();const file=new File([blob],'daily-bible-promise.png',{type:'image/png'});
      if(navigator.share&&(!navigator.canShare||navigator.canShare({files:[file]}))){
        await navigator.share({files:[file],title:reference,text:reference+' — Bible Reading Companion'});
      }else{
        const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='daily-bible-promise.png';link.click();URL.revokeObjectURL(url);
        setMessage(tamil?'படம் பதிவிறக்கப்பட்டது. அதை WhatsApp-ல் பகிரலாம்.':'Image downloaded. You can now share it on WhatsApp.');
      }
    }catch(error){if(error?.name!=='AbortError')setMessage(tamil?'பகிர முடியவில்லை. மீண்டும் முயற்சிக்கவும்.':'Could not share the image. Please try again.');}
    finally{setBusy(false);}
  }
  async function downloadImage(){
    setBusy(true);setMessage('');
    try{const blob=await createImage();const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='daily-bible-promise.png';link.click();URL.revokeObjectURL(url);setMessage(tamil?'வாக்குத்தத்தப் படம் பதிவிறக்கப்பட்டது.':'Promise image downloaded.');}
    catch{setMessage(tamil?'படத்தை உருவாக்க முடியவில்லை.':'Could not create the image.');}
    finally{setBusy(false);}
  }
  return <div className="promise-share-panel">
    <div className="promise-share-copy">
      <div className="promise-share-icon"><ImageIcon size={20}/></div>
      <div><h3>{tamil?'இன்றைய வாக்குத்தத்தத்தைப் பகிருங்கள்':'Share today’s promise'}</h3><p>{tamil?'அழகான இயற்கைக் காட்சியுடன் படமாக உருவாக்கி WhatsApp மற்றும் பிற செயலிகளில் பகிரலாம்.':'Create a scenic verse image to share on WhatsApp and other apps.'}</p></div>
    </div>
    <div className="promise-share-actions">
      <button type="button" className="primary-btn compact" onClick={sharePromise} disabled={busy}><Share2 size={17}/>{busy?(tamil?'உருவாக்குகிறது…':'Preparing…'):(tamil?'பகிரவும்':'Share')}</button>
      <button type="button" className="text-btn" onClick={downloadImage} disabled={busy}><Download size={17}/>{tamil?'படத்தைப் பதிவிறக்கு':'Download image'}</button>
    </div>
    {message&&<p className="promise-share-message" role="status">{message}</p>}
  </div>;
}
