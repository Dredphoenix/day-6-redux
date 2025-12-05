import { useDispatch } from "react-redux";
import { openModal } from "../features/ui/uiSlice";

function DemoComponent() {
  const dispatch = useDispatch();
  return (
    <div>
      <button
        className="border rounded-md bg-black text-lg text-white font-semibold p-2"
        onClick={()=>dispatch(openModal(
          <div className="font-semibold text-emerald-600">
             This is Modal content
          </div>
        ))}
      >
        Open Modal
      </button>
    </div>
  );
}

export default DemoComponent;
