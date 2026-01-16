const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export async function uploadReceiptImage(file) {
  const formData = new FormData();
  formData.append("photo", file);

  const res = await fetch(`${BASE_URL}/upload`, {
    method: "POST",
    body: formData
  });

  if (!res.ok) {
    throw new Error(`Upload failed (${res.status})`);
  }

  return res.json();
}
