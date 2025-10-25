import { z } from 'zod';
import mongoose from 'mongoose';

const objectIdString = z.string().refine(val => mongoose.Types.ObjectId.isValid(val), {
    message: 'Invalid ObjectId',
});
import { seoSchema } from './seoSchema.js';
const headerSchema = z.object({
  dayNumber: z.string().min(1, "رقم اليوم مطلوب"),
  nights: z.string().min(0, "عدد الليالي لا يمكن أن يكون سالبًا"),
  location: objectIdString
});


// --- 🧭 itinerarySchema ---
export const itinerarySchema = z.array(z.object({
  day: z.string().min(1, "اليوم مطلوب"),
  title: z.string().min(1, "العنوان مطلوب"),
  description: z.string().min(1, "الوصف مطلوب")
}));


// --- 🧳 packageSchema ---
export const packageSchema = z.object({
  name: z.string().min(1, "اسم الباقة مطلوب"),
  price: z.string().min(1, "السعر مطلوب"),
  rate: z.string().default("3"),

  header: headerSchema,

  itinerary: itinerarySchema,

  includes: z.array(z.string().trim()).optional(),
  excludes: z.array(z.string().trim()).optional(),

  description: z.string().min(1, "الوصف مطلوب"),
  descText: z.string().optional(),
  slug: z.string().optional(),

  country: objectIdString,
  cities: z.union([z.array(objectIdString, { required_error: "يجب اختيار المدن" }), objectIdString]),
  packageType: objectIdString,

  imageCover: z.string().optional(),
  images: z.array(z.string()).optional(),
  alt: z.string().optional(),
  seo: seoSchema
});


export const packageUpdateSchema = packageSchema.partial()