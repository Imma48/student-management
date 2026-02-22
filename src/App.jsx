import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./component/Navbar";
import Dashboard from "./Pages/Dashboard";
import Students from "./Pages/Students";
import AddStudent from "./Pages/AddStudent";
import EditStudent from "./Pages/EditStudent";
import ViewStudent from "./Pages/ViewStudent";
import initialStudents from "./data/student";

function App() {
  // application state: list of students
  const [students, setStudents] = useState(initialStudents);

  // create a new student, assign a unique id
  const addStudent = (studentData) => {
    const nextId =
      students.length > 0 ? Math.max(...students.map((s) => s.id)) + 1 : 1;
    setStudents((prev) => [...prev, { ...studentData, id: nextId }]);
  };

  // update an existing student by id
  const updateStudent = (updated) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === updated.id ? { ...s, ...updated } : s)),
    );
  };

  // remove a student by id
  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />

        <Routes>
          <Route path="/" element={<Dashboard students={students} />} />
          <Route
            path="/students"
            element={<Students students={students} onDelete={deleteStudent} />}
          />
          <Route
            path="/add-student"
            element={<AddStudent addStudent={addStudent} />}
          />
          <Route
            path="/edit/:id"
            element={
              <EditStudent students={students} updateStudent={updateStudent} />
            }
          />
          <Route
            path="/view/:id"
            element={<ViewStudent students={students} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
export default App;
