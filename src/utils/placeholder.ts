import sharp from 'sharp';
import path from 'node:path';

// Rozmazaný náhled fotky vložený přímo do HTML (~0,5 KB). Je vidět okamžitě
// a ostrá fotka se přes něj vykreslí, jakmile se stáhne – bez bílého probliknutí.
// Generuje se při každém buildu, takže sedí i po výměně fotky.
const cache = new Map<string, Promise<string>>();

const createPlaceholder = async (file: string) => {
  const { data, info } = await sharp(path.resolve(file))
    .rotate()
    .resize(16, 16, { fit: 'inside' })
    .jpeg({ quality: 60 })
    .toBuffer({ resolveWithObject: true });
  const href = `data:image/jpeg;base64,${data.toString('base64')}`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${info.width}" height="${info.height}" viewBox="0 0 ${info.width} ${info.height}"><filter id="b" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="1"/><feComponentTransfer><feFuncA type="discrete" tableValues="1 1"/></feComponentTransfer></filter><image width="100%" height="100%" preserveAspectRatio="none" filter="url(#b)" href="${href}"/></svg>`;
  return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`;
};

/** CSS hodnota url(...) s rozmazaným náhledem. `file` je cesta od kořene projektu, např. public/foto.jpg. */
export const placeholder = (file: string) => {
  if (!cache.has(file)) cache.set(file, createPlaceholder(file));
  return cache.get(file)!;
};

/** Styl pro <img> z /public: náhled je pozadím obrázku, dokud se fotka nestáhne. */
export const placeholderStyle = async (publicSrc: string) =>
  `background: ${await placeholder(path.join('public', publicSrc))} center / cover no-repeat`;
