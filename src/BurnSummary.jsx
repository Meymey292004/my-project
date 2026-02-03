function BurnSummary({ workout, totalBurn }) {
  return (
    <div style={styles.card}>
      <h3 style={{ color: "#fff" }}>Workout Summary</h3>

      <div style={styles.summaryBox}>
        {workout.exercise && (
          <p style={{ marginBottom: "10px" }}>{workout.exercise}</p>
        )}

        <h2>
          Total Burn: <span>{totalBurn} cal</span>
        </h2>

        {workout.duration && workout.calories && (
          <small>
            {workout.duration} × {workout.calories}
          </small>
        )}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "linear-gradient(135deg, #ff5722, #ff9800)",
    padding: "25px",
    borderRadius: "12px",
    width: "300px",
    color: "#fff",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  },
  summaryBox: {
    background: "rgba(255,255,255,0.15)",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
  },
};

export default BurnSummary;
