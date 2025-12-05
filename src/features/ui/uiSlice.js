import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    isModalOpen: false,
    modalMode: "add",   // add or edit
    editingNote: null,  // the note object for edit mode
  },
  reducers: {
    openAddModal: (state) => {
      state.isModalOpen = true;
      state.modalMode = "add";
      state.editingNote = null;
    },
    openEditModal: (state, action) => {
      state.isModalOpen = true;
      state.modalMode = "edit";
      state.editingNote = action.payload;
    },
    closeModal: (state) => {
      state.isModalOpen = false;
      state.editingNote = null;
    }
  }
});

export const { openAddModal, openEditModal, closeModal } = uiSlice.actions;
export default uiSlice.reducer;
