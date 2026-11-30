/**
 * Clientseitige Bildkomprimierung auf <= 3 MB bei maximaler Schärfe für die Biometrie-Analyse.
 */

const MAX_TARGET_BYTES = 3 * 1024 * 1024;
const MAX_DIMENSION = 3000;

export interface CompressionResult {
  file: File;
  compressed: boolean;
  originalSizeKB: number;
  finalSizeKB: number;
}

export async function compressImageTo3MB(file: File): Promise<CompressionResult> {
  const originalSizeKB = Math.round(file.size / 1024);

  if (file.size <= MAX_TARGET_BYTES) {
    return { file, compressed: false, originalSizeKB, finalSizeKB: originalSizeKB };
  }

  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = async () => {
      URL.revokeObjectURL(objectUrl);
      try {
        let width = img.naturalWidth;
        let height = img.naturalHeight;

        if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
          if (width > height) {
            height = Math.round((height * MAX_DIMENSION) / width);
            width = MAX_DIMENSION;
          } else {
            width = Math.round((width * MAX_DIMENSION) / height);
            height = MAX_DIMENSION;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d", { willReadFrequently: false });
        if (!ctx) {
          return resolve({ file, compressed: false, originalSizeKB, finalSizeKB: originalSizeKB });
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, width, height);

        const qualitySteps = [0.95, 0.92, 0.88, 0.84, 0.8];
        let chosenBlob: Blob | null = null;

        for (const quality of qualitySteps) {
          const blob = await new Promise<Blob | null>((res) =>
            canvas.toBlob(res, "image/jpeg", quality)
          );
          if (blob) {
            chosenBlob = blob;
            if (blob.size <= MAX_TARGET_BYTES) break;
          }
        }

        if (!chosenBlob) {
          return resolve({ file, compressed: false, originalSizeKB, finalSizeKB: originalSizeKB });
        }

        const newFileName = file.name.replace(/\.[^.]+$/, "") + ".jpg";
        const compressedFile = new File([chosenBlob], newFileName, {
          type: "image/jpeg",
          lastModified: Date.now(),
        });

        resolve({
          file: compressedFile,
          compressed: true,
          originalSizeKB,
          finalSizeKB: Math.round(compressedFile.size / 1024),
        });
      } catch (err) {
        reject(err);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Das Bild konnte im Browser nicht geladen werden."));
    };

    img.src = objectUrl;
  });
}
