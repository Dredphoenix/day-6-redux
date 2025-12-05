import { useDispatch } from "react-redux";
import { openAddModal } from "./features/ui/uiSlice";
import NotesList from "./components/NotesList";
import Modal from "./components/Modal"

const App = () => {
  const dispatch = useDispatch();

  return (
    <div>
      <button className="bg-gray-900 shadow-md font-semibold text-white p-2 rounded-md m-4" onClick={() => dispatch(openAddModal())}>
        Add Note
      </button>

      <NotesList />
      <Modal />
    </div>
  );
};

export default App;
