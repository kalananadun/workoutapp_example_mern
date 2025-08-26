import React, { useState } from 'react';
import { useWorkOutContext } from '../hooks/useWorkOutContext';

const WorkOutForm = () => {
  const [title, setTitle] = useState('');
  const [reps, setReps] = useState(0);
  const [load, setLoad] = useState(0);
  const [loading, setLoading] = useState(false);  // Loading state

  const { workouts, dispatch } = useWorkOutContext();

  const onSubmitWorkOut = async (e) => {
    e.preventDefault();

    // Simple validation
    if (reps <= 0 || load <= 0 || !title.trim()) {
      alert('Please provide valid inputs for title, reps, and load.');
      return;
    }

    const workout = { title, reps, load };

    try {
      setLoading(true);  // Set loading to true when the request starts

      const response = await fetch('http://localhost:4000/api/workout', {
        method: 'POST',
        body: JSON.stringify(workout),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const json = await response.json();
      const data = json.data;

      if (response.ok) {
        dispatch({ type: "CREATE_WORKOUT", payload: data });
        // Optionally reset form
        setTitle('');
        setReps(0);
        setLoad(0);
      } else {
        console.log('Error adding workout');
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);  // Set loading to false after request completes
    }
  };

  return (
    <form className="create" onSubmit={onSubmitWorkOut}>
      <h3>Add a new Workout</h3>
      <hr />
      <label htmlFor="title">Title</label>
      <input
        type="text"
        name="title"
        id="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <label htmlFor="reps">Reps</label>
      <input
        type="number"
        name="reps"
        id="reps"
        value={reps}
        onChange={(e) => setReps(Number(e.target.value))}
      />
      <label htmlFor="load">Load</label>
      <input
        type="number"
        name="load"
        id="load"
        value={load}
        onChange={(e) => setLoad(Number(e.target.value))}
      />
      <button type="submit" disabled={loading}> 
        {loading ? 'Adding...' : 'Add workout'}
      </button>
    </form>
  );
};

export default WorkOutForm;
