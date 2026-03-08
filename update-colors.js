const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

function replaceColors(filePath) {
  if (!filePath.endsWith('.tsx') && !filePath.endsWith('.ts')) return;
  let content = fs.readFileSync(filePath, 'utf-8');
  let original = content;

  // Backgrounds
  content = content.replace(/bg-\[\#020617\]/g, 'bg-white');
  content = content.replace(/bg-black/g, 'bg-white');
  content = content.replace(/from-\[\#020617\]/g, 'from-white');
  content = content.replace(/from-black/g, 'from-white');
  
  // Text colors
  content = content.replace(/text-white/g, 'text-brand-primary-900');
  content = content.replace(/text-slate-200/g, 'text-brand-primary-900/80');
  content = content.replace(/text-slate-300/g, 'text-brand-primary-900/70');
  content = content.replace(/text-slate-400/g, 'text-brand-primary-900/60');
  content = content.replace(/text-slate-500/g, 'text-brand-primary-900/50');

  // Borders, Faint Backgrounds
  content = content.replace(/border-white\/([0-9]+)/g, 'border-brand-primary-900/$1');
  content = content.replace(/border-gray-800/g, 'border-brand-primary-900/10');
  content = content.replace(/bg-white\/([0-9]+)/g, 'bg-brand-primary-900/$1');
  content = content.replace(/bg-gray-900/g, 'bg-brand-primary-900/5');

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`Updated ${filePath}`);
  }
}

walkDir('./src/components/pages/Landing', replaceColors);
