import { useState, useEffect } from "react";

function Upload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ AUTO REDIRECT IF NOT LOGGED IN
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
    }
  }, []);

  const uploadResume = async () => {
  if (!file) {
    alert("Please select a file");
    return;
  }

  setLoading(true);

  // 1. Create a simple JSON object (Matching your Java 'Resume' model)
  const resumeData = {
    name: "Ambika",
    skills: "Java, Spring Boot, React", // We will extract this later
  };

  try {
    const res = await fetch("http://localhost:8081/resume/save", { // FIXED URL
      method: "POST",
      headers: {
        "Content-Type": "application/json", // Telling Java we are sending JSON
      },
      body: JSON.stringify(resumeData), // Converting object to a string
    });

    const data = await res.json();
    console.log("API RESPONSE:", data);
    setResult(data);

  } catch (error) {
    console.error("Error:", error);
  }
  setLoading(false);
};

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>AI Resume Analyzer 🚀</h1>

        <p style={styles.subtitle}>
          Upload your resume and get instant AI feedback
        </p>

        <input
          type="file"
          style={styles.input}
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          style={{
            ...styles.button,
            opacity: loading ? 0.7 : 1,
          }}
          onClick={uploadResume}
        >
          {loading ? "Analyzing..." : "Upload & Analyze"}
        </button>

        {result && (
          <div style={styles.resultBox}>
            <h2>📊 Result</h2>

            <p style={styles.score}>
              Score: <span>{result.score}</span>
            </p>

            <div style={styles.feedback}>
              <strong>AI Feedback:</strong>
              <pre style={styles.pre}>{result.feedback}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Upload;

// 🎨 STYLES
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    fontFamily: "Arial",
  },

  card: {
    background: "#fff",
    padding: "35px",
    borderRadius: "18px",
    width: "420px",
    textAlign: "center",
    boxShadow: "0 15px 35px rgba(0,0,0,0.25)",
  },

  title: {
    marginBottom: "10px",
    fontSize: "24px",
  },

  subtitle: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "20px",
  },

  input: {
    marginBottom: "15px",
    padding: "8px",
    width: "100%",
  },

  button: {
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "#fff",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    cursor: "pointer",
    width: "100%",
    fontSize: "16px",
  },

  resultBox: {
    marginTop: "25px",
    textAlign: "left",
    background: "#f9f9f9",
    padding: "18px",
    borderRadius: "12px",
  },

  score: {
    fontWeight: "bold",
    marginBottom: "10px",
  },

  feedback: {
    marginTop: "10px",
  },

  pre: {
    fontSize: "14px",
    lineHeight: "1.5",
  },
};