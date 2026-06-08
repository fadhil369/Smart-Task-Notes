const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const input = path.join(__dirname, '..', 'public', 'icons', 'logo.png');
const outDir = path.join(__dirname, '..', 'public', 'icons');

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

if (!fs.existsSync(input)) {
  console.error('Source logo not found at', input);
  console.error('Please place your uploaded Smart Task Notes logo at public/icons/logo.png');
  process.exit(1);
}

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

async function generate() {
  for (const size of sizes) {
    const out = path.join(outDir, `icon-${size}x${size}.png`);
    await sharp(input).resize(size, size, { fit: 'cover' }).png({ quality: 90 }).toFile(out);
    console.log('Wrote', out);
  }
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
