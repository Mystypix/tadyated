// Obrázky z /public posíláme přes Netlify Image CDN ve velikosti, jakou stránka potřebuje.
// Netlify sám vybere nejlepší formát (AVIF/WebP/JPEG) podle prohlížeče.
// Při lokálním vývoji CDN neběží, proto se tam použije původní soubor.
const useCdn = import.meta.env.PROD;

const cdnUrl = (src: string, params: string) => `/.netlify/images?url=${encodeURIComponent(src)}&${params}`;

export const imageUrl = (src: string, width: number) => (useCdn ? cdnUrl(src, `w=${width}&q=75`) : src);

export const responsiveImage = (src: string, widths: number[], sizes: string) => ({
  src: imageUrl(src, widths[Math.floor(widths.length / 2)]),
  srcset: useCdn ? widths.map((width) => `${imageUrl(src, width)} ${width}w`).join(', ') : undefined,
  sizes: useCdn ? sizes : undefined,
});

// Boční fotka podstránek: na počítači polovina šířky, na mobilu celá šířka.
export const contentBg = (src: string) => responsiveImage(src, [640, 960, 1280, 1600, 2000], '(max-width: 980px) 100vw, 50vw');

// Náhled pro sdílení na sociálních sítích (1200 × 630).
// position=top drží v záběru obličej, když se portrét ořízne na šířku.
export const ogImageUrl = (src: string, site: URL | undefined, position: 'center' | 'top' = 'center') =>
  new URL(cdnUrl(src, `w=1200&h=630&fit=cover&position=${position}&fm=jpg&q=80`), site ?? 'https://tetovanited.cz').href;
