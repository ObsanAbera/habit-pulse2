import { useState } from "react";

export default function AddHabit({ onAdd }) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    onAdd(trimmedName);
    setName("");
  };

  return (
    <section className="card add-habit-card" aria-label="Add a new habit">
      <h2>Add a new habit</h2>
      <form className="add-habit-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="habit-input"
          placeholder="Enter your habit name..."
          aria-label="Habit name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit" className="add-btn">
          + Add Habit
        </button>
      </form>
    </section>
  );
}
