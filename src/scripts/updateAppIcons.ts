// Convert to CommonJS (require) style for Node.js
const fs = require('fs');
const path = require('path');

const portfolioPath = path.resolve(__dirname, '../data/portfolio.ts');
const appStoreProjects = [
  {
    id: '6477770277',
    title: 'Logos: Coptic Christian Dating',
  },
  {
    id: '6449279097',
    title: 'Smart AI Chatbot & Assistant',
  },
  {
    id: '1323581363',
    title: 'DoublePi',
  },
  {
    id: '1594071573',
    title: 'GM Klang Business Community',
  },
];

async function fetchAppIcon(appId) {
  const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
  const url = `https://itunes.apple.com/lookup?id=${appId}`;
  const res = await fetch(url);
  const data = await res.json();
  if (data.resultCount > 0) {
    return data.results[0].artworkUrl512 || data.results[0].artworkUrl100;
  }
  return null;
}

async function updatePortfolio() {
  let content = fs.readFileSync(portfolioPath, 'utf-8');

  for (const project of appStoreProjects) {
    const iconUrl = await fetchAppIcon(project.id);
    if (!iconUrl) {
      console.warn(`No icon found for ${project.title}`);
      continue;
    }
    // Improved regex to match the image field regardless of whitespace or formatting
    const imageRegex = new RegExp(`(title:\s*['\"]${project.title}['\"],[^]*?image:\s*)['\"][^'\"]+['\"]`, 'm');
    content = content.replace(imageRegex, `$1'${iconUrl}'`);
    console.log(`Updated ${project.title} with icon: ${iconUrl}`);
  }

  fs.writeFileSync(portfolioPath, content, 'utf-8');
  console.log('portfolio.ts updated with App Store icons.');
}

updatePortfolio().catch(console.error); 