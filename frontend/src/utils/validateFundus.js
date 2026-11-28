export function validateRetinalFundusImage(file) {
  return new Promise((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      const width = img.width;
      const height = img.height;

      if (width < 150 || height < 150) {
        URL.revokeObjectURL(objectUrl);
        resolve({
          valid: false,
          reason: 'Resolusi gambar terlalu rendah (minimal 150×150 piksel). Harap unggah citra fundus retina yang jelas.',
        });
        return;
      }

      const canvas = document.createElement('canvas');
      const size = 128;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, size, size);

      const imageData = ctx.getImageData(0, 0, size, size).data;

      let centerRedSum = 0;
      let centerGreenSum = 0;
      let centerBlueSum = 0;
      let centerPixelCount = 0;

      let cornerBrightnessSum = 0;
      let cornerPixelCount = 0;

      const centerRadius = size * 0.32;
      const half = size / 2;

      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const idx = (y * size + x) * 4;
          const r = imageData[idx];
          const g = imageData[idx + 1];
          const b = imageData[idx + 2];

          const distFromCenter = Math.hypot(x - half, y - half);

          if (distFromCenter <= centerRadius) {
            centerRedSum += r;
            centerGreenSum += g;
            centerBlueSum += b;
            centerPixelCount++;
          } else if (
            (x < 18 && y < 18) ||
            (x > size - 18 && y < 18) ||
            (x < 18 && y > size - 18) ||
            (x > size - 18 && y > size - 18)
          ) {
            cornerBrightnessSum += (r + g + b) / 3;
            cornerPixelCount++;
          }
        }
      }

      URL.revokeObjectURL(objectUrl);

      const avgR = centerRedSum / centerPixelCount;
      const avgG = centerGreenSum / centerPixelCount;
      const avgB = centerBlueSum / centerPixelCount;
      const avgCornerBrightness = cornerBrightnessSum / cornerPixelCount;

      const isRetinalWarmSpectrum =
        avgR > 65 &&
        avgR > avgG * 1.15 &&
        avgR > avgB * 1.45 &&
        avgG > avgB * 1.1;

      const hasDarkFundusBorders = avgCornerBrightness < 75;

      if (!isRetinalWarmSpectrum || !hasDarkFundusBorders) {
        resolve({
          valid: false,
          reason:
            'Gambar ditolak: File yang diunggah tidak terdeteksi sebagai citra fundus retina manusia. Harap unggah foto retina mata dari kamera fundus medis.',
        });
        return;
      }

      resolve({ valid: true, reason: '' });
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve({
        valid: false,
        reason: 'File gambar rusak atau tidak dapat dibaca oleh sistem.',
      });
    };

    img.src = objectUrl;
  });
}