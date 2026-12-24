import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { Frame } from './frame.jsx';
import { MapIjazah } from './MapIjazah.tsx';
const root = createRoot(document.getElementById('app'));
window.tampil = async (f) => {
  flushSync(() => root.render(<Frame.Provider value={f}><MapIjazah /></Frame.Provider>));
  await Promise.all([...document.images].map((i) => i.decode()));
};
