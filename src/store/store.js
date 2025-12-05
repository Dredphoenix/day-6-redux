import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "../features/ui/uiSlice";
import notesReducer from "../notes/notesSlice" ;
import { saveState,loadState } from "../LocalStorage";

const persistedState = loadState();

const store = configureStore({
    reducer:{
        ui:uiReducer,
        notes:notesReducer,
    },
    preloadedState:persistedState,
});

store.subscribe(() => {
  saveState({
    notes: store.getState().notes
  });
});

export default store;