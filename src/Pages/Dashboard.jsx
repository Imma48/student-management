import { Link } from "react-router-dom";

function Dashboard({ students }) {
  const totalStudents = students.length;
  const activeStudents = students.filter((student) => student.active).length;
  const totalCourses = new Set(students.map((student) => student.course)).size;

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Dashboard</h2>
      <div className="row">
        <div className="col-md-4">
          <div className="card text-center">
            <div className="card-header">Total Students</div>
            <div className="card-body">
              <p id="total-students" className="card-title">
                {totalStudents}
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-center">
            <div className="card-header">Total Courses</div>
            <div className="card-body">
              <p id="total-courses" className="card-title">
                {totalCourses}
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-center">
            <div className="card-header">Active Students</div>
            <div className="card-body">
              <p id="active-students" className="card-title">
                {activeStudents}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <Link to="/students" className="btn btn-outline-primary">
          View All Students
        </Link>
      </div>
    </div>
  );
}
export default Dashboard;
