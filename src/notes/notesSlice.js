import { createSlice } from "@reduxjs/toolkit";

const notesSlice = createSlice({
  name: "notes",
  initialState: {
    list: []
  },
  reducers: {
    addNote: (state, action) => {
      state.list.push(action.payload);
    },
    updateNote: (state, action) => {
      const { id, title, description } = action.payload;
      const index = state.list.findIndex(n => n.id === id);
      if (index !== -1) {
        state.list[index] = { id, title, description };
      }
    },
    deleteNote: (state, action) => {
      state.list = state.list.filter(n => n.id !== action.payload);
    }
  }
});

export const { addNote, updateNote, deleteNote } = notesSlice.actions;
export default notesSlice.reducer;
