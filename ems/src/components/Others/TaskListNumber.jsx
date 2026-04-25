import React from "react";

const TaskListNumber = () => {
  const cardStyle = {
    borderRadius: "12px",
    width: "10%",
    padding: "24px 36px",
    backgroundColor: "#f87171", 
  };

  return (
    <div
      style={{
        display: "flex",
        marginTop: "40px",
        justifyContent: "space-around",
        gap: "20px",
        flexWrap: "wrap", 
      }}
    >
      <div style={cardStyle}>
        <h2 style={{ fontSize: "30px", fontWeight: "600", margin: 0 }}>0</h2>
        <h3 style={{ fontSize: "20px", fontWeight: "500", margin: 0 }}>
          New Task
        </h3>
      </div>

      <div style={cardStyle}>
        <h2 style={{ fontSize: "30px", fontWeight: "600", margin: 0 }}>0</h2>
        <h3 style={{ fontSize: "20px", fontWeight: "500", margin: 0 }}>
          New Task
        </h3>
      </div>

      <div style={cardStyle}>
        <h2 style={{ fontSize: "30px", fontWeight: "600", margin: 0 }}>0</h2>
        <h3 style={{ fontSize: "20px", fontWeight: "500", margin: 0 }}>
          New Task
        </h3>
      </div>

      <div style={cardStyle}>
        <h2 style={{ fontSize: "30px", fontWeight: "600", margin: 0 }}>0</h2>
        <h3 style={{ fontSize: "20px", fontWeight: "500", margin: 0 }}>
          New Task
        </h3>
      </div>
    </div>
  );
};

export default TaskListNumber;