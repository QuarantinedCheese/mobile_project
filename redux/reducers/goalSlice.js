import { createSlice } from "@reduxjs/toolkit";

// Storing the overall goal, completed goal, and a list of goals in the redux store
export const goalSlice = createSlice({
    name: 'goal',
    initialState: {
        overall: 0,
        completed: 0,
        goals: []
    },
    reducers: {
        increaseGoal: (state, action) => {
            state.overall += action.payload;
        },
        decreaseGoal: (state, action) => {
            if (state.overall > 0) {
                state.overall -= action.payload;
            }
        },
        setGoal: (state, action) => {
            state.overall = action.payload;
        },

        increaseCompleted: (state, action) => {
            state.completed += action.payload;
        },
        decreaseCompleted: (state, action) => {
            state.completed -= action.payload;
        },
        setCompleted: (state, action) => {
            state.completed = action.payload;
        },

        appendGoal: (state, action) => {
            state.goals.push(action.payload);
        },
        removeGoal: (state, action) => {
            state.goals.splice(
                state.goals.findIndex(v => v.id === action.payload.id), 1
            );
        },
        setGoals: (state, action) => {
            state.goals = action.payload;
        },
        clearGoals: (state) => {
            state.goals = [];
            state.overall = 0;
            state.completed = 0;
        }
    }
});

export const {
    increaseGoal, decreaseGoal, setGoal,
    increaseCompleted, decreaseCompleted, setCompleted,
    appendGoal, removeGoal, setGoals, clearGoals
} = goalSlice.actions;


export default goalSlice.reducer;