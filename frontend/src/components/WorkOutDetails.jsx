import React from 'react';
import { useWorkOutContext } from '../hooks/useWorkOutContext';

const WorkOutDetails = ({ workout }) => {
  const { dispatch } = useWorkOutContext();

  const deleteWorkOut = async (e, id) => {
    e.preventDefault();
    console.log('Deleting workout with id:', id);
    
    const response = await fetch(`http://localhost:4000/api/workout/${id}`, {
      method: 'DELETE',
    });

    const json = await response.json();
    if (response.ok) {
      // If the deletion was successful, update the context state
      dispatch({ type: 'DELETE_WORKOUT', payload: id });
      console.log(json);
    } else {
      console.error('Failed to delete workout:', json);
    }
  };

  return (
    <div>
      <p><strong>{workout.title}</strong></p>
      <p>Reps: <strong>{workout.reps}</strong></p>
      <p>Load: <strong>{workout.load}</strong></p>
      <p>
        <button onClick={(e) => deleteWorkOut(e, workout._id)}>DELETE</button>
      </p>
    </div>
  );
};

export default WorkOutDetails;
