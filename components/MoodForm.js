import { useState } from 'react';

/**
 * Form for selecting a mood and writing an optional note.
 * @param {object} props
 * @param {(entry: import('../types').MoodEntry) => void} props.onAddMood
 */
export default function MoodForm({ onAddMood }) {
  const [mood, setMood] = useState('Happy');
  const [note, setNote] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const newEntry = {
      mood,
      note: note.trim(),
      timestamp: new Date().toISOString(),
    };
    onAddMood(newEntry);
    // Reset form
    setNote('');
    setMood('Happy');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Record your mood</h2>
      <label htmlFor="mood-select">Mood</label>
      <select
        id="mood-select"
        value={mood}
        onChange={(e) => setMood(e.target.value)}
      >
        <option value="Happy">Happy</option>
        <option value="Sad">Sad</option>
        <option value="Neutral">Neutral</option>
        <option value="Angry">Angry</option>
        <option value="Excited">Excited</option>
        <option value="Anxious">Anxious</option>
        <option value="Tired">Tired</option>
      </select>
      <label htmlFor="note">Notes (optional)</label>
      <textarea
        id="note"
        rows={3}
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <button type="submit">Add Entry</button>
    </form>
  );
}