import CopyButton from "../UI/CopyButton.jsx";
import "./JsonPanel.css";

export default function JsonPanel({ data }) {
  const text = data ? JSON.stringify(data, null, 2) : "";

  return (
    <div className="panel">
      <div className="panelTop">
        <h2 className="panelTitle">Server Response</h2>
        <CopyButton text={text} />
      </div>
      <pre className="pre">
        {data ? text : "Nothing yet — upload to see JSON."}
      </pre>
    </div>
  );
}
