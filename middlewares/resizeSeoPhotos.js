import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const resizeSeoPhotos = async (req, res, next) => {
  if (!req.files) return next();

  const modelName = "seoPage";
  const uploadDir = path.join(__dirname, `../uploads/img/${modelName}`);

  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  // Process all uploaded files dynamically
  for (const [fieldName, files] of Object.entries(req.files)) {
    if (Array.isArray(files)) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const fileName = `${modelName}-${fieldName}-${Date.now()}-${i}.jpeg`;
        file.path = path.join(uploadDir, fileName);

        await sharp(file.buffer)
          .resize(1200, 800)
          .toFormat("jpeg")
          .jpeg({ quality: 90 })
          .toFile(file.path);
      }
    }
  }

  next();
};