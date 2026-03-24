import { useState } from "react";

export default function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

 const handleUpload = async () => {
  const formData = new FormData();
  formData.append("file", selectedFile); // "file" must match @RequestParam name

  const response = await fetch("http://localhost:8081/resume/upload", {
    method: "POST",
    body: formData,
    // ❌ Do NOT add Content-Type header — browser sets it automatically
  });

  const data = await response.json();
  setScore(data.score); // adjust based on your response shape
};

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>AI Resume Analyzer 🚀</h1>

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button onClick={uploadResume}>
          {loading ? "Analyzing..." : "Upload Resume"}
        </button>

        {result && (
          <div style={styles.result}>
            <h2>Score: {result.score}</h2>
            <pre>{result.feedback}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg,#667eea,#764ba2)"
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "15px",
    textAlign: "center",
    width: "400px"
  },
  result: {
    marginTop: "20px",
    textAlign: "left"
  }
};