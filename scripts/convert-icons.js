// Convertir SVG a PNG para PWA
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const iconsDir = path.join(__dirname, '../public/icons');

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

async function convertIcons() {
  console.log('Convirtiendo iconos SVG a PNG...\n');

  for (const size of sizes) {
    const svgPath = path.join(iconsDir, `icon-${size}x${size}.svg`);
    const pngPath = path.join(iconsDir, `icon-${size}x${size}.png`);

    if (fs.existsSync(svgPath)) {
      await sharp(svgPath)
        .resize(size, size)
        .png()
        .toFile(pngPath);
      console.log(`✅ Creado: icon-${size}x${size}.png`);
    }
  }

  // Apple Touch Icon (180x180)
  const appleSvg = path.join(iconsDir, 'apple-touch-icon.svg');
  const applePng = path.join(iconsDir, 'apple-touch-icon.png');
  if (fs.existsSync(appleSvg)) {
    await sharp(appleSvg)
      .resize(180, 180)
      .png()
      .toFile(applePng);
    console.log('✅ Creado: apple-touch-icon.png');
  }

  // Favicon ICO (creamos un PNG de 32x32 que se usará como favicon)
  const favicon32 = path.join(__dirname, '../public/favicon.svg');
  const faviconPng = path.join(__dirname, '../public/favicon.png');
  if (fs.existsSync(favicon32)) {
    await sharp(favicon32)
      .resize(32, 32)
      .png()
      .toFile(faviconPng);
    console.log('✅ Creado: favicon.png');
  }

  console.log('\n🎉 Todos los iconos PNG han sido generados!');
}

convertIcons().catch(console.error);
