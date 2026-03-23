function TaskCard(props) {
  return (
    <div
    
      style={{
        border: "1px solid #a47f7f",
        padding: "15px",
        margin: "10px 0",
        borderRadius: "12px",
        backgroundColor: "white",
        boxShadow: "0 2px 5px rgba(215, 50, 50, 0.1)",
        width: "300px",color: "black"
      }}
    >
      <h2>{props.title}</h2>
      <p><strong>Due Date:</strong> {props.dueDate}</p>
      <p><strong>Status:</strong> {props.status}</p>
    </div>
  );
}

export default TaskCard;