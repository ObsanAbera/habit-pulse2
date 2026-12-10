export default function HabitItem({ habit, onToggle, onDelete }) {
  return (
    <li className="habit-item">
      <div className="habit-left">
        <div className="habit-icon" aria-hidden="true">
          {habit.icon || "✨"}
        </div>
        <div className="habit-info">
          <p className={`habit-name ${habit.completed ? "completed" : ""}`}>
            {habit.name}
          </p>
          <span className="habit-time">{habit.time || "Daily"}</span>
        </div>
      </div>

      <div className="habit-actions">
        <label className="checkbox-label">
          <input
            type="checkbox"
            className="checkbox-input"
            checked={habit.completed}
            onChange={() => onToggle(habit.id)}
            aria-label={`Mark "${habit.name}" as ${
              habit.completed ? "incomplete" : "completed"
            }`}
          />
          <span className="checkbox-visual" aria-hidden="true">
            {habit.completed && (
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </span>
        </label>

        <button
          type="button"
          className="delete-btn"
          onClick={() => onDelete(habit.id)}
          aria-label={`Delete "${habit.name}"`}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </button>
      </div>
    </li>
  );
}