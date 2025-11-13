import { getDatabase, ref, set } from "firebase/database";
import { app } from "../Firebase";
const AppData = () => {
  const addDemoData = (userId, name, phone) => {
    console.log(userId, name, phone);
    const db = getDatabase(app);
    set(ref(db, "student/" + userId), {
      studentName: name,
      phone: phone,
    });
  };
  return (
    <div>
      Add Data
      <button
        onClick={() => {
          addDemoData(1123, "Kartik", 1245678977);
        }}
      >
        Add Demo Data{" "}
      </button>
    </div>
  );
};

export default AppData;
