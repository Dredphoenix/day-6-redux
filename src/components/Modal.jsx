import { useSelector,useDispatch } from "react-redux";
import { addNote,updateNote } from "../notes/notesSlice";
import { closeModal } from "../features/ui/uiSlice";
import { useState,useEffect } from "react";

const Modal = () => {
  const dispatch = useDispatch();
  const { isModalOpen, modalMode, editingNote } = useSelector(state => state.ui);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (modalMode === "edit" && editingNote) {
      setTitle(editingNote.title);
      setDescription(editingNote.description);
    } else {
      setTitle("");
      setDescription("");
    }
  }, [modalMode, editingNote]);

  if (!isModalOpen) return null;

  const handleSubmit = () => {
    if (modalMode === "add") {
      dispatch(addNote({
        id: Date.now(),
        title,
        description
      }));
    } else {
      dispatch(updateNote({
        id: editingNote.id,
        title,
        description
      }));
    }

    dispatch(closeModal());
  };

  return (
   <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
  <div className="bg-white w-full max-w-md rounded-xl shadow-xl p-6 animate-scaleIn">
    <h2 className="text-2xl font-bold text-gray-800 mb-4">
      {modalMode === "add" ? "Add Note" : "Edit Note"}
    </h2>

    <input
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      placeholder="Enter title"
      className="w-full border border-gray-300 rounded-lg p-3 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    <textarea
      value={description}
      onChange={(e) => setDescription(e.target.value)}
      placeholder="Enter description"
      className="w-full border border-gray-300 rounded-lg p-3 h-28 resize-none mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    <div className="flex items-center justify-end gap-3">
      <button
        onClick={() => dispatch(closeModal())}
        className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium"
      >
        Cancel
      </button>

      <button
        onClick={handleSubmit}
        className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium"
      >
        {modalMode === "add" ? "Add" : "Update"}
      </button>
    </div>
  </div>
</div>

  );
};

export default Modal;
