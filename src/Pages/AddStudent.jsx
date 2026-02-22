import { useNavigate, Link } from "react-router-dom";
import StudentForm from "../component/StudentForm";

const AddStudent = ({ addStudent }) => {
  const navigate = useNavigate();

  const handleSubmit = (formData) => {
    addStudent(formData);
    navigate("/students");
  };

  return (
    <div className="container mt-4">
      <div className="mb-3">
        <Link to="/students" className="btn btn-outline-secondary">
          <span className="me-2">&larr;</span> Back to Students
        </Link>
      </div>

      <h2 className="mb-4">Add New Student</h2>

      <StudentForm onSubmit={handleSubmit} submitLabel="Add Student" />
    </div>
  );
};

export default AddStudent;
