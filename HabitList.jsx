import HabitItem from "./HabitItem";

export default function HabitList({ habits, onToggle, onDelete }) {
  return (
    <section className="habits-section" aria-label="My daily habits">
      <div className="section-header">
        <h2>My daily habits</h2>
        <span className="badge badge-blue">Today</span>
      </div>

      {habits.length === 0 ? (
        <div className="card empty-state">
          No habits yet. Add one below to start tracking your day!
        </div>
      ) : (
        <ul className="habit-list">
          {habits.map((habit) => (
            <HabitItem
              key={habit.id}
              habit={habit}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
