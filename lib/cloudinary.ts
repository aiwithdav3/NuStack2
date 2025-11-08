import { v2 as cloudinary } from "cloudinary";
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!
});
export function thumb(publicId: string) {
  return cloudinary.url(publicId, { width: 400, height: 400, crop: "fill", format: "jpg" });
}
export function large(publicId: string) {
  return cloudinary.url(publicId, { width: 1600, height: 900, crop: "fill", format: "jpg" });
}
