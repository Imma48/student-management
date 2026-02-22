import { Link, useParams } from "react-router-dom";

function ViewStudent({ students }) {
  const { id } = useParams();
  const student = students.find((s) => s.id === parseInt(id));

  if (!student) {
    return (
      <div className="container mt-4">
        <p className="text-danger">Student not found.</p>
        <Link to="/students" className="btn btn-secondary">
          Back to list
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="mb-4">
        <Link to="/students" className="btn btn-outline-secondary">
          <span className="me-2">&larr;</span> Back to Students List
        </Link>
      </div>
      <h2>Student Profile</h2>
      <div className="card">
        <div className="card-body">
          <p>
            <strong>Name:</strong> {student.firstName} {student.secondName}
          </p>
          <p>
            <strong>Adm No:</strong> {student.admissionNumber}
          </p>
          <p>
            <strong>Email:</strong> {student.email}
          </p>
          <p>
            <strong>Course:</strong> {student.course}
          </p>
          <p>
            <strong>Status:</strong> {student.active ? "Active" : "Inactive"}
          </p>
        </div>
      </div>
      <hr className="my-4" />

      <div className="d-grid gap-2 d-md-flex justify-content-md-end">
        <Link to="/students" className="btn btn-secondary">
          Close
        </Link>
        <Link to={`/edit/${student.id}`} className="btn btn-warning">
          Edit Details
        </Link>
      </div>
    </div>
  );
}
export default ViewStudent;
