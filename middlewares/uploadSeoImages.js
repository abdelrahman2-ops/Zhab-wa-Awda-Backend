import fs from "fs";
import { cloudinaryUploadImage } from "../utils/cloudinary.js";

export const uploadSeoImages = async (req, res, next) => {
  if (!req.files) return next();

  if (!req.body.sections) req.body.sections = {};

  // Process all uploaded files dynamically
  // req.files is an array when using upload.any()
  const files = Array.isArray(req.files) ? req.files : Object.values(req.files).flat();
  
  for (const file of files) {
    try {
      const result = await cloudinaryUploadImage(file.path);
      await fs.promises.unlink(file.path); // Clean up local file

      const fieldName = file.fieldname;

      // Handle section images with dot notation: sections[sectionName][image] or sections[sectionName][images]
      if (fieldName.startsWith('sections[') && fieldName.includes('][image')) {
        // Extract section name from fieldName like "sections[gallery][image]" or "sections[gallery][images]"
        const match = fieldName.match(/sections\[([^\]]+)\]\[(images?)\]/);
        if (match) {
          const sectionName = match[1];
          const imageField = match[2]; // "image" or "images"
          
          if (!req.body.sections[sectionName]) {
            req.body.sections[sectionName] = {};
          }
          
          if (imageField === 'image') {
            // Single image
            req.body.sections[sectionName].image = result.secure_url;
          } else if (imageField === 'images') {
            // Multiple images array
            if (!req.body.sections[sectionName].images) {
              req.body.sections[sectionName].images = [];
            }
            req.body.sections[sectionName].images.push(result.secure_url);
          }
        }
      } else {
        // Log unknown patterns for debugging
        console.log(`Unknown image field pattern: ${fieldName}`);
      }
    } catch (error) {
      console.error(`Error uploading ${file.fieldname}:`, error);
      // Clean up file even if upload fails
      try {
        await fs.promises.unlink(file.path);
      } catch (unlinkError) {
        console.error(`Error cleaning up file ${file.path}:`, unlinkError);
      }
    }
  }

  next();
};