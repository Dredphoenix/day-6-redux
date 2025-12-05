import { useDispatch,useSelector } from "react-redux";
import { deleteNote } from "../notes/notesSlice";
import { openEditModal } from "../features/ui/uiSlice";

const NotesList = () => {
  const notes = useSelector(state => state.notes.list);
  const dispatch = useDispatch();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 w-full max-w-5xl mx-auto">
  {notes.map(note => (
    <div
      key={note.id}
      className="bg-white p-5 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
    >
      <h3 className="text-xl font-semibold text-gray-800 mb-2">
        {note.title}
      </h3>

      <p className="text-gray-600 mb-4">
        {note.description}
      </p>

      <div className="flex items-center justify-end gap-3">
        <button
          onClick={() => dispatch(openEditModal(note))}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700"
        >
          Edit
        </button>

        <button
          onClick={() => dispatch(deleteNote(note.id))}
          className="px-4 py-2 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  ))}
</div>

  );
};

export default NotesList;
