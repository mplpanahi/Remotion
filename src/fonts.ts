import { continueRender, delayRender, staticFile } from 'remotion';

let fontLoaded = false;

export const loadLocalFonts = () => {
  if (fontLoaded || typeof document === 'undefined') {
    return;
  }
  fontLoaded = true;

  const waitForFont = delayRender('Loading local Vazirmatn font');

  const arabicFace = new FontFace(
    'Vazirmatn',
    `url(${staticFile('fonts/vazirmatn-arabic-wght-normal.woff2')}) format('woff2')`,
    { weight: '100 900', style: 'normal' }
  );

  const latinFace = new FontFace(
    'Vazirmatn',
    `url(${staticFile('fonts/vazirmatn-latin-wght-normal.woff2')}) format('woff2')`,
    { weight: '100 900', style: 'normal' }
  );

  Promise.all([arabicFace.load(), latinFace.load()])
    .then(([loadedArabic, loadedLatin]) => {
      const fonts = document.fonts as unknown as { add: (font: FontFace) => void };
      fonts.add(loadedArabic);
      fonts.add(loadedLatin);
      continueRender(waitForFont);
    })
    .catch((err) => {
      console.error('Failed to load local Vazirmatn font:', err);
      continueRender(waitForFont);
    });
};
