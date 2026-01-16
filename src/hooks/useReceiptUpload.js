import { useCallback, useState } from "react";
import { uploadReceiptImage } from "../api/receiptsApi.js";

export function useReceiptUpload() {
  const [file, setFile] = useState(null);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  const selectFile = useCallback((nextFile) => {
    setFile(nextFile || null);
    setError("");
  }, []);

  const clear = useCallback(() => {
    setFile(null);
    setData(null);
    setError("");
    setUploading(false);
  }, []);

  const upload = useCallback(async () => {
    if (!file) return;

    setUploading(true);
    setError("");
    setData(null);

    try {
      const result = await uploadReceiptImage(file);
      setData(result);
    } catch (err) {
      setError(err?.message || "Something went wrong");
    } finally {
      setUploading(false);
    }
  }, [file]);

  return {
    file,
    data,
    error,
    uploading,
    selectFile,
    clear,
    upload
  };
}
