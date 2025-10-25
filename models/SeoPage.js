import mongoose from "mongoose";
import { generateSlug } from "../utils/slugifyHelper.js";

const seoSchema = new mongoose.Schema(
  {
    metaTitle: { type: String, trim: true, maxlength: 60 },
    metaDescription: { type: String, trim: true, maxlength: 160 },
    keywords: { type: String, trim: true },
    slugUrl: { type: String, trim: true, sparse: true },
    priority: { type: Number, default: 0.5 },
    changeFrequency: {
      type: String,
      enum: ["always", "hourly", "daily", "weekly", "monthly", "yearly", "never"],
      default: "monthly",
    },
    noIndex: {
      type: String,
      enum: ["true", "false"],
      default: "false"
    },
    noFollow: {
      type: String,
      enum: ["true", "false"],
      default: "false"
    },
    noArchive: {
      type: String,
      enum: ["true", "false"],
      default: "false"
    },
    noSnippet: {
      type: String,
      enum: ["true", "false"],
      default: "false"
    },

    ogTitle: { type: String, trim: true, maxlength: 60 },
    ogDescription: { type: String, trim: true, maxlength: 160 },
    ogImage: { type: String, trim: true },
  },
  { _id: false }
);

const baseSectionSchema = new mongoose.Schema({
  title: { type: String, trim: true },
  subtitle: { type: String, trim: true },
  btnText: { type: String, trim: true },
}, { _id: false });


const seoPageSchema = new mongoose.Schema({
  title: { type: String, trim: true, required: true },
  subtitle: { type: String, trim: true },
  description: { type: String, trim: true },
  descText: { type: String, trim: true },
  sections: {
    type: Map,
    of: baseSectionSchema,
    default: new Map()
  },
  slug: { type: String, unique: true, sparse: true },
  seo: { type: seoSchema, default: {} },

  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

seoPageSchema.pre('save', async function (next) {
  if (!this.slug && this.title) {
    this.slug = await generateSlug(this.title, this.constructor);
  }

  if (!this.seo?.slugUrl && this.slug) {
    if (!this.seo) this.seo = {};
    this.seo.slugUrl = this.slug;
  }

  next();
});

export default mongoose.model("SeoPage", seoPageSchema);