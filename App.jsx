import { useState, useEffect } from "react";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import ProgressBar from "./components/ProgressBar";
import HabitList from "./components/HabitList";
import AddHabit from "./components/AddHabit";

const STORAGE_KEY = "habitpulse_habits";

const INITIAL_HABITS = [
  {
    id: "1",
    name: "Wake up early",
    time: "6:00 AM",
    icon: "🌅",
    completed: true,
  },
  {
    id: "2",
    name: "Read for 30 minutes",
    time: "8:00 AM",
    icon: "📚",
    completed: true,
  },
  { id: "3", name: "Exercise", time: "9:00 AM", icon: "💪", completed: false },
  {
    id: "4",
    name: "Learn JavaScript",
    time: "2:00 PM",
    icon: "💻",
    completed: false,
  },
  {
    id: "5",
    name: "Drink enough water",
    time: "All day",
    icon: "💧",
    completed: false,
  },
];

export default function App() {
  const [habits, setHabits] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved !== null ? JSON.parse(saved) : INITIAL_HABITS;
    } catch {
      return INITIAL_HABITS;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  }, [habits]);

  const handleAddHabit = (name) => {
    const newHabit = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      name,
      time: "Daily",
      icon: "✨",
      completed: false,
    };
    setHabits((prev) => [...prev, newHabit]);
  };

  const handleToggleHabit = (id) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id ? { ...habit, completed: !habit.completed } : habit,
      ),
    );
  };

  const handleDeleteHabit = (id) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== id));
  };

  const totalHabits = habits.length;
  const completedHabits = habits.filter((habit) => habit.completed).length;
  const remainingHabits = totalHabits - completedHabits;
  const progress =
    totalHabits === 0 ? 0 : Math.round((completedHabits / totalHabits) * 100);

  return (
    <div className="app">
      <Header />

      <main className="container">
        <section className="greeting">
          <h1>Good morning! 👋</h1>
          <p>Small steps every day lead to big changes.</p>
        </section>

        <Dashboard
          total={totalHabits}
          completed={completedHabits}
          remaining={remainingHabits}
        />

        <ProgressBar
          progress={progress}
          completed={completedHabits}
          total={totalHabits}
        />

        <HabitList
          habits={habits}
          onToggle={handleToggleHabit}
          onDelete={handleDeleteHabit}
        />

        <AddHabit onAdd={handleAddHabit} />

        <footer className="footer">
          HabitPulse &middot; Build better habits, one day at a time.
        </footer>
      </main>
    </div>
  );
}
