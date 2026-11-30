/**
 * Upload an image file to ImgBB
 * @param file File object from input
 * @returns Promise<string> direct URL of uploaded image
 */
export async function uploadImageToImgBB(file: File): Promise<string> {
  const apiKey =
    process.env.NEXT_PUBLIC_IMGBB_API_KEY ||
    process.env.VITE_IMGBB_API_KEY ||
    "e3f35865b35624bbeaa368d645ff1a34";

  if (!apiKey) {
    throw new Error("ImgBB API কী পাওয়া যায়নি");
  }

  // Validate file type
  if (!file.type.startsWith("image/")) {
    throw new Error("অনুগ্রহ করে শুধুমাত্র ছবি ফাইল (JPG, PNG, WEBP ইত্যাদি) নির্বাচন করুন");
  }

  // Validate file size (max 10MB)
  const maxSizeInBytes = 10 * 1024 * 1024;
  if (file.size > maxSizeInBytes) {
    throw new Error("ছবির সাইজ ১০ মেগাবাইটের (10MB) কম হতে হবে");
  }

  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`ছবি আপলোড ব্যর্থ হয়েছে (${response.status})`);
  }

  const data = await response.json();

  if (!data.success || !data.data?.url) {
    throw new Error(data.error?.message || "ছবি আপলোড সম্পন্ন হতে পারেনি");
  }

  return (data.data.display_url || data.data.url) as string;
}

