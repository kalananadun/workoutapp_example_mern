import React from 'react'
import { useEffect,useState } from 'react'
// custom hooks
import { useWorkOutContext } from '../hooks/useWorkOutContext.js';

// components
import WorkOutDetails from '../components/WorkOutDetails';
import WorkOutForm from '../components/WorkOutForm';

const Home = () => {
  const {workouts,dispatch} = useWorkOutContext();
  useEffect(()=>{
    const fetchWorkOut = async ()=>{
      // fetch the work outs
      const response = await fetch("http://localhost:4000/api/workout");
      const json = await response.json();

      if(response.ok){
        console.log(json.data);
        dispatch({type:"SET_WORKOUTS",payload:json.data});

      }
      else{
        console.log(`error`);
      }
    }
    fetchWorkOut();
  },[]);
  return (
    <div>
      {workouts && workouts.map((work)=>{
        return (
          <WorkOutDetails key={work._id} workout={work} />
        )
      })}
      <WorkOutForm/>
    </div>
  )
}

export default Home