export default function Dashboard({ total, completed, remaining }) {
  const encouragement =
    total === 0
      ? "Add your first habit!"
      : remaining === 0
        ? "All habits done!"
        : `${remaining} remaining · Keep going!`;

  return (
    <section className="dashboard" aria-label="Daily habit statistics">
      <div className="card">
        <p className="stat-label">Total habits</p>
        <p className="stat-value">{total}</p>
        <p className="stat-subtext">Your daily goals</p>
      </div>

      <div className="card">
        <p className="stat-label">Completed</p>
        <p className="stat-value stat-value-green">
          {completed}/{total}
        </p>
        <p className="stat-subtext">{encouragement}</p>
      </div>
    </section>
  );
}
