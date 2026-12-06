import { useState } from 'react';
import { screenshots, lessons } from './lessons';
import { Link } from 'react-router-dom';

export default function Report() {
  const [name, setName] = useState('');
  const [images, setImages] = useState<Record<number, string>>({});
  const completed = Object.keys(images).length;
  async function attach(index: number, file?: File) {
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) { window.alert('Choose a PNG, JPG or WebP screenshot.'); return; }
    const data = await new Promise<string>((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = reject; reader.readAsDataURL(file); });
    setImages(prev => ({ ...prev, [index]: data }));
  }
  return <div className="report"><div className="report-controls card p-4 mb-4">
    <h2>Screenshot submission PDF</h2><p>Capture the whole browser window, including the tab title <strong>PS/2022/107</strong> and address bar. Attach each real screenshot below in order.</p>
    <p>Images stay in this page's memory. Reloading or leaving this page clears them. Keep your original screenshot files.</p>
    <label htmlFor="studentName" className="form-label">Your full name (optional)</label><input id="studentName" className="form-control mb-3" value={name} onChange={e => setName(e.target.value)} />
    <div><button className="btn btn-primary" disabled={completed !== screenshots.length} onClick={() => window.print()}>Print / Save as PDF</button><span className="ms-3">{completed} / {screenshots.length} screenshots attached</span></div>
    <p className="mt-3 mb-0">After all images are attached, choose Save as PDF in the print dialog, A4 landscape, default margins, background graphics on, browser headers/footers off. Check every page before submitting.</p>
  </div>
  <section className="report-cover"><div className="lesson-label">COSC 32133 / BECS 32263 · Full-Stack Software Development</div><h1>Assignment 03<br />React Practical Exercises</h1><p className="fs-4">PS/2022/107{name && <><br />{name}</>}</p><p>Practical outputs from all nine React lessons</p></section>
  {screenshots.map((shot, index) => <section className="report-shot" key={shot.title}>
    <div className="lesson-label">Lesson {shot.lesson} · {lessons[shot.lesson - 1]}</div><h2>{String(index + 1).padStart(2, '0')}. {shot.title}</h2>
    <div className="report-controls"><p>{shot.action}</p><p><Link to={shot.path} target="_blank" rel="noreferrer">Open exercise in a new tab</Link></p><label className="form-label" htmlFor={`shot-${index}`}>Attach screenshot {index + 1}</label><input id={`shot-${index}`} type="file" accept="image/png,image/jpeg,image/webp" className="form-control mb-3" onChange={e => void attach(index, e.target.files?.[0])} /></div>
    {images[index] ? <img src={images[index]} alt={shot.title} /> : <p className="screenshot-placeholder">Attach your screenshot here.</p>}
    <p className="report-caption">PS/2022/107 · Figure {index + 1}: {shot.title}</p>
  </section>)}
  </div>;
}
