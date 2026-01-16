import { useRef } from "react";
import { useReceiptUpload } from "../../hooks/useReceiptUpload.js";
import { CloudIcon, SendIcon, UploadIcon } from "../Icons/Icons.jsx";
import Spinner from "../UI/Spinner.jsx";
import JsonPanel from "../JsonPanel/JsonPanel.jsx";
import "./ReceiptUploader.css";

export default function ReceiptUploader() {
  const fileInputRef = useRef(null);

  const { file, data, error, uploading, selectFile, clear, upload } =
    useReceiptUpload();

  const openFilePicker = () => fileInputRef.current?.click();

  const onFiles = (files) => {
    if (!files || !files.length) return;
    selectFile(files[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onFiles(e.dataTransfer.files);
  };

  return (
    <div className="page">
      <div className="wrap">
        <div className="card">
          <header className="header">
            <div className="headerIcon">
              <CloudIcon />
            </div>
            <div>
              <h1 className="title">Upload Receipt</h1>
              <p className="sub">PNG, JPG, or HEIC • Max ~20MB</p>
            </div>
          </header>

          <div className="body">
            {/* Left */}
            <div>
              <div
                className="dropzone"
                onDragOver={(e) => {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = "copy";
                }}
                onDrop={handleDrop}
                onClick={openFilePicker}
                role="button"
                tabIndex={0}
              >
                <div className="dropInner">
                  <div className="iconBadge">
                    <UploadIcon />
                  </div>
                  <div className="dropTitle">Drag & drop your image</div>
                  <div className="dropHint">or click to browse</div>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hiddenInput"
                  onChange={(e) => onFiles(e.target.files)}
                />
              </div>

              {file && (
                <div className="fileRow">
                  <div className="fileName">
                    <strong>Selected:</strong> {file.name}
                  </div>
                  <button onClick={clear} className="linkBtn" type="button">
                    Clear
                  </button>
                </div>
              )}

              <div className="actions">
                <button
                  onClick={upload}
                  disabled={!file || uploading}
                  className="primaryBtn"
                  type="button"
                >
                  {uploading ? (
                    <span className="inlineFlex">
                      <Spinner /> Uploading…
                    </span>
                  ) : (
                    <span className="inlineFlex">
                      <SendIcon /> Send
                    </span>
                  )}
                </button>

                <button
                  onClick={openFilePicker}
                  className="secondaryBtn"
                  type="button"
                >
                  Choose file
                </button>
              </div>

              {error && <div className="error">{error}</div>}
            </div>

            {/* Right */}
            <JsonPanel data={data} />
          </div>
        </div>

        <p className="footNote">
          Tip: change the endpoint using <code className="code">VITE_API_BASE_URL</code>.
        </p>
      </div>
    </div>
  );
}
