import React, { useState } from "react";
import API from "../api/axios";
import "./ExpenseSplitter.css";



function AddExpense() {
  const [members, setMembers] = useState(["You"]);
  const [newMember, setNewMember] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [splitAmong, setSplitAmong] = useState([]);

  const handleAddMember = () => {
    if (newMember.trim() && !members.includes(newMember.trim())) {
      setMembers([...members, newMember.trim()]);
      setNewMember("");
    }
  };

  const handleRemoveMember = (name) => {
    setMembers(members.filter((m) => m !== name));
    setSplitAmong(splitAmong.filter((m) => m !== name));
  };

  const handleAddExpense = () => {
    if (!description || !amount || !paidBy || splitAmong.length === 0) {
      alert("Please fill in all fields");
      return;
    }

    const perPerson = (parseFloat(amount) / splitAmong.length).toFixed(2);
    const newExpense = {
      description,
      amount: parseFloat(amount),
      paidBy,
      splitAmong,
      perPerson,
    };

    setExpenses([...expenses, newExpense]);
    setDescription("");
    setAmount("");
    setPaidBy("");
    setSplitAmong([]);
  };

  return (
    <div className="expense-container">
      <h2>💰 Expense Splitter</h2>
      <p>Split expenses fairly among your travel group</p>

      {/* --- Travelers --- */}
      <div className="section">
        <h3>👥 Travelers</h3>
        <div className="member-input">
          <input
            type="text"
            placeholder="Enter traveler name"
            value={newMember}
            onChange={(e) => setNewMember(e.target.value)}
          />
          <button onClick={handleAddMember}>Add</button>
        </div>
        <div className="member-list">
          {members.map((m) => (
            <span key={m} className="member-chip">
              {m}
              {m !== "You" && (
                <button onClick={() => handleRemoveMember(m)}>✖</button>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* --- Add Expense --- */}
      <div className="section">
        <h3>➕ Add Expense</h3>
        <div className="expense-form">
          <input
            type="text"
            placeholder="Description (e.g., Dinner, Taxi)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <select value={paidBy} onChange={(e) => setPaidBy(e.target.value)}>
            <option value="">Paid By</option>
            {members.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          <div className="split-list">
            <p>Split Among:</p>
            {members.map((m) => (
              <label key={m}>
                <input
                  type="checkbox"
                  checked={splitAmong.includes(m)}
                  onChange={(e) =>
                    e.target.checked
                      ? setSplitAmong([...splitAmong, m])
                      : setSplitAmong(splitAmong.filter((s) => s !== m))
                  }
                />
                {m}
              </label>
            ))}
          </div>

          <button className="add-btn" onClick={handleAddExpense}>
            Add Expense
          </button>
        </div>
      </div>

      {/* --- Expense List --- */}
      {expenses.length > 0 && (
        <div className="section">
          <h3>📋 Expenses</h3>
          {expenses.map((exp, index) => (
            <div key={index} className="expense-card">
              <p>
                <strong>{exp.description}</strong> — ₹{exp.amount}
              </p>
              <p>
                Paid by <b>{exp.paidBy}</b> | Split among{" "}
                {exp.splitAmong.join(", ")} ({exp.perPerson}/person)
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AddExpense;
