import TaskCard from "./taskcard";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>My Task List</h1>

      <TaskCard
        title="Finish React Homework"
        dueDate="March 15, 2026"
        status="Not Completed"
      />

      <TaskCard
        title="Study JavaScript"
        dueDate="March 18, 2026"
        status="In Progress"
      />

      <TaskCard
        title="Submit Assignment"
        dueDate="March 20, 2026"
        status="Completed"
      />
    </div>
  );
}

export default App;