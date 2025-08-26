import { createContext, useReducer } from "react";

// Create context
export const WorkOutcontext = createContext();

// Reducer function
export const WorkOutReducer = (state, action) => {
    switch (action.type) {
        case "SET_WORKOUTS":
            // Log the action payload for debugging
            
            return {
                workouts: action.payload
            };
        case "CREATE_WORKOUT":
            // Add new workout to the beginning of the workouts array
            console.log(`PYLOD: ${JSON.stringify(action.payload, null, 2)}`);
            return {
                workouts: [action.payload, ...state.workouts]
            };
        case "DELETE_WORKOUT":
            return{
                // remove the particular data and kept remainder
                workouts :[]
            }
        default:
            return state;
    }
};

// Context provider component
export const WorkOutContextProvider = ({ children }) => {
    // Initialize state with workouts as an empty array
    const [state, dispatch] = useReducer(WorkOutReducer, { workouts: [] });

    return (
        <WorkOutcontext.Provider value={{ ...state, dispatch }}>
            {children}
        </WorkOutcontext.Provider>
    );
};
