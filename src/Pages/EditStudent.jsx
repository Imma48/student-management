import { useParams, useNavigate, Link } from "react-router-dom";
import StudentForm from "../component/StudentForm";

const EditStudent = ({ students, updateStudent }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const student = students.find((s) => s.id === parseInt(id));

  if (!student) {
    return (
      <div className="edit-student-page">
        <div className="error-message">
          <h2>Student not found</h2>
          <Link to="/students" className="btn btn-primary">
            <span className="me-2">&larr;</span> Back to Students
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = (formData) => {
    updateStudent({ ...formData, id: parseInt(id) });
    navigate("/students");
  };

  return (
    <div className="edit-student-page">
      <div className="page-header">
        <h1 className="page-title">Edit Student</h1>
        <p className="page-subtitle">Update student information</p>
      </div>

      <div className="form-container">
        <StudentForm
          onSubmit={handleSubmit}
          initialData={student}
          submitLabel="Update Student"
        />
      </div>
    </div>
  );
};

export default EditStudent;
