// Script para generar iconos PWA
// Ejecutar: node scripts/generate-icons.js

const fs = require('fs');
const path = require('path');

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const iconsDir = path.join(__dirname, '../public/icons');

// Crear SVG base con el logo de SinVello (color rosa #E6336E)
const createSVG = (size) => {
  const padding = Math.floor(size * 0.1);
  const innerSize = size - (padding * 2);
  const fontSize = Math.floor(size * 0.25);

  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#E6336E;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#C91E5A;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${Math.floor(size * 0.2)}" fill="url(#grad)"/>
  <text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle"
        font-family="Arial, sans-serif" font-weight="bold" font-size="${fontSize}" fill="white">
    SV
  </text>
  <text x="50%" y="78%" dominant-baseline="middle" text-anchor="middle"
        font-family="Arial, sans-serif" font-size="${Math.floor(fontSize * 0.4)}" fill="white" opacity="0.9">
    INVENTARIO
  </text>
</svg>`;
};

// Asegurar que existe el directorio
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Generar SVGs para cada tamaño
sizes.forEach(size => {
  const svg = createSVG(size);
  const filename = `icon-${size}x${size}.svg`;
  fs.writeFileSync(path.join(iconsDir, filename), svg);
  console.log(`Created: ${filename}`);
});

// Crear un favicon.svg
const faviconSvg = createSVG(32);
fs.writeFileSync(path.join(__dirname, '../public/favicon.svg'), faviconSvg);
console.log('Created: favicon.svg');

// Crear apple-touch-icon (180x180)
const appleTouchIcon = createSVG(180);
fs.writeFileSync(path.join(iconsDir, 'apple-touch-icon.svg'), appleTouchIcon);
console.log('Created: apple-touch-icon.svg');

console.log('\n✅ Iconos SVG generados correctamente!');
console.log('\n📝 Nota: Para convertir SVG a PNG, puedes usar:');
console.log('   - https://cloudconvert.com/svg-to-png');
console.log('   - O instalar sharp: npm install sharp');
