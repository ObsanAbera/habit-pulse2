export default function ProgressBar({ progress, completed, total }) {
  return (
    <section className="card progress-card" aria-label="Today's progress">
      <div className="progress-header">
        <h2>Today&apos;s progress</h2>
        <span className="progress-percent">{progress}%</span>
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <p className="progress-caption">
        {completed} of {total} habits completed
      </p>
    </section>
  );
}
