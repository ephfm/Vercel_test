/**
 * List of recorded mood entries.
 * @param {object} props
 * @param {import('../types').MoodEntry[]} props.entries
 * @param {(timestamp: string) => void} props.onDelete
 */
export default function MoodList({ entries, onDelete }) {
  if (!entries || entries.length === 0) {
    return <p>No mood entries yet. Start by adding one above!</p>;
  }
  // Sort entries by timestamp descending
  const sorted = [...entries].sort(
    (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
  );
  return (
    <div>
      <h2>History</h2>
      <ul>
        {sorted.map((entry) => {
          const date = new Date(entry.timestamp);
          return (
            <li key={entry.timestamp}>
              <div className="entry-info">
                <span><strong>{date.toLocaleString()}</strong></span>
                <span>Mood: {entry.mood}</span>
                {entry.note && <span>Note: {entry.note}</span>}
              </div>
              <button
                className="delete-button"
                onClick={() => onDelete(entry.timestamp)}
              >
                Delete
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}