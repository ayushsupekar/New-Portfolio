const fs = require('fs');
const path = require('path');
const { createCanvas, loadImage } = require('canvas');

async function checkImages() {
  const dir = path.join(__dirname, 'public/sequence');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.png')).sort();
  
  console.log(`Found ${files.length} images`);
  
  for (let i = 0; i < files.length; i += 5) {
    const file = files[i];
    console.log(`Checking ${file}...`);
    // we don't have canvas module installed, we can't do this easily.
  }
}
checkImages();
