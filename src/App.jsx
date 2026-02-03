import { useState } from "react";
import WorkoutForm from "./WorkoutForm";
import BurnSummary from "./BurnSummary";

function App() {
  const [workout, setWorkout] = useState({
    exercise: "",
    duration: "",
    calories: "",
  });

  const totalBurn =
    workout.duration && workout.calories
      ? (workout.duration * workout.calories).toFixed(2)
      : "0.00";

  const clearLog = () => {
    setWorkout({
      exercise: "",
      duration: "",
      calories: "",
    });
  };

  return (
    <div style={styles.container}>
      <h2>Workout Tracker</h2>
      <p style={{ marginBottom: "20px" }}>
        Enter workout details to calculate calories burned
      </p>

      <div style={styles.cardContainer}>
        <WorkoutForm
          workout={workout}
          setWorkout={setWorkout}
          clearLog={clearLog}
        />
        <BurnSummary workout={workout} totalBurn={totalBurn} />
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    padding: "40px",
    textAlign: "center",
    background: "#fff7f3",
    minHeight: "100vh",
  },
  cardContainer: {
    display: "flex",
    gap: "30px",
    justifyContent: "center",
  },
};

export default App;

