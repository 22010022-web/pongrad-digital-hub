/**
 * Compress and center-crop an image File into a square WebP/JPEG data URL
 * suitable for profile avatars in Supabase JSONB / TEXT columns.
 */
export async function compressAvatarToDataUrl(
  file: File,
  size = 400
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("ไม่สามารถอ่านไฟล์รูปภาพได้"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("ไฟล์นี้ไม่ใช่รูปภาพที่รองรับ"));
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("ไม่สามารถประมวลผลรูปภาพได้"));
          return;
        }
        // Center-crop square with slight upward bias for portraits
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = Math.max(0, (img.height - minSide) * 0.35);
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

        const webp = canvas.toDataURL("image/webp", 0.8);
        resolve(
          webp.startsWith("data:image/webp")
            ? webp
            : canvas.toDataURL("image/jpeg", 0.82)
        );
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Compress a widescreen/landscape photo File into a WebP/JPEG data URL
 * preserving its original aspect ratio (suitable for School Showcase slides).
 */
export async function compressSlideImageToDataUrl(
  file: File,
  maxWidth = 1600,
  maxHeight = 1000
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("ไม่สามารถอ่านไฟล์รูปภาพได้"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("ไฟล์นี้ไม่ใช่รูปภาพที่รองรับ"));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("ไม่สามารถประมวลผลรูปภาพได้"));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        const webp = canvas.toDataURL("image/webp", 0.8);
        resolve(
          webp.startsWith("data:image/webp")
            ? webp
            : canvas.toDataURL("image/jpeg", 0.82)
        );
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
