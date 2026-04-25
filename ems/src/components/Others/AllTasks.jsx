import React from "react";

const AllTasks = () => {
    const containerStyle = {
        backgroundColor: "#1c1c1c",
        padding: "20px",
        borderRadius: "8px",
        marginTop: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        maxHeight: "300px",     
        overflowY: "auto",      
      };

  const rowStyle = (bgColor) => ({
    backgroundColor: bgColor,
    padding: "10px 16px",
    display: "flex",
    justifyContent: "space-between",
    borderRadius: "6px",
    color: "#000",
  });

  return (
    <div style={containerStyle}>
      <div style={rowStyle("#f87171")}>
        <h2>Sarthak</h2>
        <h3>Make a UI Design</h3>
        <h5>Status</h5>
      </div>

      <div style={rowStyle("#60a5fa")}>
        <h2>Sarthak</h2>
        <h3>Make a UI Design</h3>
        <h5>Status</h5>
      </div>

      <div style={rowStyle("#4ade80")}>
        <h2>Sarthak</h2>
        <h3>Make a UI Design</h3>
        <h5>Status</h5>
      </div>

      <div style={rowStyle("#c084fc")}>
        <h2>Sarthak</h2>
        <h3>Make a UI Design</h3>
        <h5>Status</h5>
      </div>

      <div style={rowStyle("#f87171")}>
        <h2>Sarthak</h2>
        <h3>Make a UI Design</h3>
        <h5>Status</h5>
      </div>

      <div style={rowStyle("#f87171")}>
        <h2>Sarthak</h2>
        <h3>Make a UI Design</h3>
        <h5>Status</h5>
      </div>
    </div>
  );
};

export default AllTasks;
