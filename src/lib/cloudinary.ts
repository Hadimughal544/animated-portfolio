import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export { cloudinary };

export async function uploadImage(
  file: string | Buffer,
  options: { folder?: string; public_id?: string } = {}
) {
  const result = await cloudinary.uploader.upload(
    typeof file === "string" ? file : `data:image/jpeg;base64,${file.toString("base64")}`,
    {
      folder: options.folder ?? "photographer-portfolio",
      public_id: options.public_id,
      resource_type: "image",
    }
  );
  return {
    url: result.secure_url,
    publicId: result.public_id,
    width: result.width,
    height: result.height,
  };
}

export async function deleteImage(publicId: string) {
  return cloudinary.uploader.destroy(publicId);
}

export async function listMedia(options: { folder?: string; max?: number; nextCursor?: string } = {}) {
  const expression = options.folder ? `folder:${options.folder}` : "resource_type:image";
  let search = cloudinary.search.expression(expression).sort_by("created_at", "desc").max_results(options.max ?? 30);
  if (options.nextCursor) {
    search = search.next_cursor(options.nextCursor);
  }
  return search.execute();
}

export function getUploadSignature(folder = "photographer-portfolio") {
  const timestamp = Math.round(Date.now() / 1000);
  const paramsToSign = { folder, timestamp };
  const signature = cloudinary.utils.api_sign_request(paramsToSign, process.env.CLOUDINARY_API_SECRET!);
  return {
    timestamp,
    signature,
    folder,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME!,
    apiKey: process.env.CLOUDINARY_API_KEY!,
  };
}
