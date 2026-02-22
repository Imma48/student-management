import React from "react";
import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const StudentTable = ({ students, onDelete }) => {
  return (
    <div className="table-responsive">
      <table className="table students-table">
        <thead>
          <tr>
            <th>First Name</th>
            <th>Second Name</th>
            <th>Admission Number</th>
            <th>Email</th>
            <th>Course</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.firstName}</td>
              <td>{student.secondName}</td>
              <td>{student.admissionNumber}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>
                <span
                  className={`badge ${student.active ? "bg-success" : "bg-secondary"}`}
                >
                  {student.active ? "Active" : "Inactive"}
                </span>
              </td>
              <td>
                <Link
                  to={`/view/${student.id}`}
                  className="btn btn-sm btn-info btn-action me-2"
                >
                  View
                </Link>
                <Link
                  to={`/edit/${student.id}`}
                  className="btn btn-sm btn-warning btn-action me-2"
                >
                  Edit
                </Link>
                <Button
                  variant="danger"
                  size="sm"
                  className="btn btn-sm btn-danger btn-action"
                  onClick={() => onDelete(student.id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
