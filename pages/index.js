import { useState, useEffect } from 'react';
import MoodForm from '@/components/MoodForm';
import MoodList from '@/components/MoodList';
import MoodChart from '@/components/MoodChart';

export default function Home() {
  const [entries, setEntries] = useState([]);

  // Load entries from localStorage when the component mounts
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('moodEntries');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            setEntries(parsed);
          }
        } catch (err) {
          console.error('Failed to parse mood entries from localStorage', err);
        }
      }
    }
  }, []);

  // Save entries to localStorage whenever they change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('moodEntries', JSON.stringify(entries));
    }
  }, [entries]);

  /**
   * Add a new mood entry to state.
   * @param {import('../types').MoodEntry} entry
   */
  const handleAddMood = (entry) => {
    setEntries((prev) => [...prev, entry]);
  };

  /**
   * Delete an entry by its timestamp.
   * @param {string} timestamp
   */
  const handleDelete = (timestamp) => {
    setEntries((prev) => prev.filter((e) => e.timestamp !== timestamp));
  };

  return (
    <main>
      <h1>Mood Tracker</h1>
      <MoodForm onAddMood={handleAddMood} />
      <MoodChart entries={entries} />
      <MoodList entries={entries} onDelete={handleDelete} />
    </main>
  );
}