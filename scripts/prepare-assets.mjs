// Готовит графические ассеты сайта из исходников в assets-src/:
//   public/ganimed-bg.png     — фон Hero/CTA (белая планета, прозрачный фон)
//   public/logo-gnd.png       — полный логотип GANYMEDE Blockchain (прозрачный фон)
//   public/logo-gnd-mark.png  — знак-планета без текста (прозрачный фон)
//   src/app/icon.png          — favicon/иконка приложения (планета на фоне #1d1d1d)
//
// Единый фон страницы #1d1d1d совпадает с фоном оригинального логотипа,
// поэтому PNG с прозрачностью сливается со страницей без видимой рамки.
//
// Запуск: bun scripts/prepare-assets.mjs   (или node scripts/prepare-assets.mjs)
import sharp from "sharp";

const MARK_CROP = { left: 265, top: 160, width: 520, height: 520 };

/**
 * Переводит яркость пикселей в альфа-канал (RGB = белый).
 * Тёмный фон исходника становится прозрачным, белые линии — непрозрачными.
 */
async function lumToAlpha(src, dst, opts = {}) {
  const { floor = 30, crop = null, resize = null, flattenBg = null, edgeFadeRect = null } = opts;
  let img = sharp(src);
  if (crop) img = img.extract(crop);
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  let j = 0;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++, j += 4) {
      const i = (y * info.width + x) * info.channels;
      const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      let a = (lum - floor) / (255 - floor);
      a = a < 0 ? 0 : a > 1 ? 1 : a;
      if (edgeFadeRect) {
        // Мягкое затухание к границам прямоугольной врезки исходного арта:
        // жёсткие края чертёжной подложки растворяются в фоне страницы
        const f = edgeFadeRect;
        const dist = Math.min(x - f.x0, f.x1 - x, y - f.y0, f.y1 - y);
        const t = Math.min(Math.max(dist / f.feather, 0), 1);
        a *= t * t * (3 - 2 * t);
      }
      out[j] = 255;
      out[j + 1] = 255;
      out[j + 2] = 255;
      out[j + 3] = Math.round(a * 255);
    }
  }
  let outImg = sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } });
  if (resize) outImg = outImg.resize(resize, resize);
  if (flattenBg) outImg = outImg.flatten({ background: flattenBg });
  await outImg.png().toFile(dst);
  console.log("OK:", dst);
}

const [,, cmd] = process.argv;
if (cmd === "--full") {
  // Полный логотип с текстом (прозрачный фон)
  await lumToAlpha("assets-src/logo-gnd.png", "public/logo-gnd.png", { floor: 30 });
}
// Знак-планета (без текста) — используется в шапке и подвале
await lumToAlpha("assets-src/logo-gnd.png", "public/logo-gnd-mark.png", { floor: 30, crop: MARK_CROP });
// Favicon: планета на едином фоне #1d1d1d
await lumToAlpha("assets-src/logo-gnd.png", "src/app/icon.png", {
  floor: 30,
  crop: MARK_CROP,
  resize: 512,
  flattenBg: { r: 29, g: 29, b: 29 },
});
// Фон Hero: белая планета, прозрачный фон. Порог 6 отсекает шум сжатия;
// края прямоугольной врезки арта (bbox 372..1100 × 86..753) растворяются на 48px
await lumToAlpha("assets-src/ganimed-bg.png", "public/ganimed-bg.png", {
  floor: 6,
  edgeFadeRect: { x0: 374, x1: 1098, y0: 88, y1: 751, feather: 48 },
});
console.log("Ассеты готовы.");
