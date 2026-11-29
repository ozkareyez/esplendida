import "dotenv/config";
import { readFile } from "node:fs/promises";
import { basename, extname, resolve } from "node:path";

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET;

const filePath = process.argv[2];
const publicId = process.argv[3] || "hero-navidad";
const folder = process.argv[4] || "esplendor/landing";

if (!filePath) {
  console.error(
    "Uso: node scripts/upload-cloudinary.mjs <ruta-imagen> [public_id] [carpeta]\n" +
      "Ejemplo: node scripts/upload-cloudinary.mjs ~/Downloads/navidad.jpg"
  );
  process.exit(1);
}

if (!cloudName || !uploadPreset) {
  console.error("Falta NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME o CLOUDINARY_UPLOAD_PRESET en .env");
  process.exit(1);
}

const MIME = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
};

const type = MIME[extname(filePath).toLowerCase()];
if (!type) {
  console.error("Formato no permitido. Usa JPG, PNG, WEBP, GIF o AVIF.");
  process.exit(1);
}

try {
  const bytes = await readFile(resolve(filePath));
  if (bytes.length > 10 * 1024 * 1024) {
    console.error("La imagen no puede superar 10MB.");
    process.exit(1);
  }

  const form = new FormData();
  form.append("file", new Blob([bytes], { type }), basename(filePath));
  form.append("upload_preset", uploadPreset);
  form.append("folder", folder);
  form.append("public_id", publicId);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: "POST",
    body: form,
  });
  const body = await res.json().catch(() => ({}));

  if (!res.ok) {
    console.error("Cloudinary:", body?.error?.message || "error al subir la imagen");
    process.exit(1);
  }

  console.log(`URL: ${body.secure_url}`);
  console.log(`publicId: ${body.public_id}`);
} catch (error) {
  console.error("Error al subir la imagen:", error instanceof Error ? error.message : error);
  process.exit(1);
}
