const fs = require('fs');
const path = require('path');

const dirs = ['./components', './app', './personal-chatbot'];

const replacements = [
  // Fix stragglers
  { regex: /bg-navy-500/g, replace: 'bg-background' },
  { regex: /bg-navy-50/g, replace: 'bg-surface' },
  { regex: /text-white/g, replace: 'text-foreground' },
  { regex: /bg-white\/5/g, replace: 'bg-surface' },
  { regex: /bg-white\/10/g, replace: 'bg-surface hover:bg-card' }, // For buttons usually
  { regex: /bg-white\/3/g, replace: 'bg-foreground/5' }, // For subtle blur overlays
];

function processDirectory(directory) {
  const files = fs.readdirSync(directory);
  
  for (const file of files) {
    const fullPath = path.join(directory, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let original = content;
      
      replacements.forEach(({ regex, replace }) => {
        content = content.replace(regex, replace);
      });
      
      if (content !== original) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

dirs.forEach(dir => processDirectory(dir));
console.log('Straggler refactoring complete.');
