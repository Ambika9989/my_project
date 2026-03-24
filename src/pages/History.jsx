import { useEffect, useState } from "react";

function History() {
  const [data, setData] = useState([]);

  const fetchData = () => {
    fetch("http://localhost:8081/api/resume/all")
      .then((res) => res.json())
      .then((res) => setData(res));
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ DELETE FUNCTION
  const deleteResume = async (id) => {
    await fetch(`http://localhost:8081/api/resume/delete/${id}`, {
      method: "DELETE",
    });

    // Refresh after delete
    fetchData();
  };

  return (
    <div>
      <h2>📚 Resume History</h2>

      <div style={styles.grid}>
        {data.map((item) => (
          <div key={item.id} style={styles.card}>
            <h4>{item.name}</h4>
            <p>Score: {item.score}</p>

            <button
              style={styles.deleteBtn}
              onClick={() => deleteResume(item.id)}
            >
              ❌ Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default History;

//
// 🎨 STYLES
//
const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },

  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
  },

  deleteBtn: {
    marginTop: "10px",
    background: "#ff4d4d",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};