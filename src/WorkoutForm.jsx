function WorkoutForm({ workout, setWorkout, clearLog }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setWorkout({ ...workout, [name]: value });
  };

  return (
    <div style={styles.card}>
      <h3>Workout Details</h3>

      <input
        type="text"
        name="exercise"
        placeholder="e.g., Running, Cycling"
        value={workout.exercise}
        onChange={handleChange}
        style={styles.input}
      />

      <input
        type="number"
        name="duration"
        placeholder="Duration (minutes)"
        value={workout.duration}
        onChange={handleChange}
        style={styles.input}
      />

      <input
        type="number"
        name="calories"
        placeholder="Calories per minute"
        value={workout.calories}
        onChange={handleChange}
        style={styles.input}
      />

      <button onClick={clearLog} style={styles.clearBtn}>
        Clear Log
      </button>
    </div>
  );
}

const styles = {
  card: {
    background: "#ffffff",
    padding: "25px",
    borderRadius: "12px",
    width: "300px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
    textAlign: "left",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ddd",
  },
  clearBtn: {
    background: "none",
    border: "none",
    color: "#ff5722",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default WorkoutForm;
