import { useLocation } from "react-router-dom";

function Result() {
  const { state } = useLocation();

  const formatFeedback = (text) => {
    if (!text) return [];

    return text.split("\n").map((line, index) => {
      if (line.toLowerCase().includes("strengths"))
        return <h3 key={index}>✅ Strengths</h3>;
      if (line.toLowerCase().includes("weaknesses"))
        return <h3 key={index}>⚠️ Weaknesses</h3>;
      if (line.toLowerCase().includes("suggestions"))
        return <h3 key={index}>💡 Suggestions</h3>;

      return <p key={index}>• {line}</p>;
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>📊 Resume Analysis</h2>

        <p style={styles.score}>
          Score: <span>{state?.score}</span>
        </p>

        <div style={styles.feedback}>
          {formatFeedback(state?.feedback)}
        </div>
      </div>
    </div>
  );
}

export default Result;

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
  },

  card: {
    background: "#fff",
    padding: "25px",
    borderRadius: "15px",
    width: "500px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  },

  score: {
    fontWeight: "bold",
    marginBottom: "15px",
  },

  feedback: {
    lineHeight: "1.6",
  },
};