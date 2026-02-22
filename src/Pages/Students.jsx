import { Link } from "react-router-dom";
import StudentTable from "../component/StudentTable";

function Students({ students, onDelete }) {
  // wrap delete handler to ask for confirmation
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      onDelete(id);
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="m-0">Students</h2>
        <Link to="/add-student" className="btn btn-primary">
          + Add Student
        </Link>
      </div>

      <StudentTable students={students} onDelete={handleDelete} />
    </div>
  );
}
export default Students;
