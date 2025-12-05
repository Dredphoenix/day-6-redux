import { useSelector,useDispatch } from "react-redux";
import { addNote,deleteNote } from "../notes/notesSlice";

function NotesComponents() {
    const notes= useSelector(state=>state.notes.list);
    const dispatch=useDispatch();

  const handleAdd=(note)=>{
    dispatch(addNote(note));
  }
  const handleDelete=(id)=>{
    dispatch(deleteNote(id));
  }

  return (
    <div>
  {notes.map(n=>(
    <div key={n.id}>
        <h2>{n.title}</h2>
        <button onClick={()=>handleDelete(n.id)}>Delete</button>
    </div>
  ))}

    </div>
  )
}

export default NotesComponents