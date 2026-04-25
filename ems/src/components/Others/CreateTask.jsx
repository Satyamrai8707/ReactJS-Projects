import React from "react";

const CreateTask = () => {
  const formStyle = {
    marginTop: "30px",
    backgroundColor: "#1e293b",
    padding: "30px",
    borderRadius: "12px",
    display: "flex",
    gap: "30px",
    maxWidth: "900px",
  };

  const leftStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "50%",
  };

  const rightStyle = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    width: "50%",
  };

  const inputStyle = {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #334155",
    backgroundColor: "#020617",
    color: "#fff",
    outline: "none",
  };

  const labelStyle = {
    fontSize: "14px",
    fontWeight: "500",
  };

  const buttonStyle = {
    marginTop: "10px",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#22c55e",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
  };
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <form style={formStyle}>
        <div style={leftStyle}>
          <h3 style={labelStyle}>Task Title</h3>
          <input
            type="text"
            placeholder="make a ui design"
            style={inputStyle}
          />

          <h3 style={labelStyle}>Date</h3>
          <input type="date" style={inputStyle} />

          <h3 style={labelStyle}>Assign to</h3>
          <input type="text" placeholder="employee name" style={inputStyle} />

          <h3 style={labelStyle}>Category</h3>
          <input
            type="text"
            placeholder="design, dev, etc.."
            style={inputStyle}
          />
        </div>

        <div style={rightStyle}>
          <div>
            <h3 style={labelStyle}>Description</h3>
            <textarea
              rows="8"
              style={{ ...inputStyle, width: "100%" }}
            ></textarea>
          </div>

          <button style={buttonStyle}>Create Task</button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
