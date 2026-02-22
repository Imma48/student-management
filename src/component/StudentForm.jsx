import React, { useState } from "react";

// `initialData` is used for prefilling the form when editing an existing student
function StudentForm({ initialData, onSubmit, submitLabel }) {
  const [formData, setFormData] = useState({
    firstName: initialData?.firstName || "",
    secondName: initialData?.secondName || "",
    admissionNumber: initialData?.admissionNumber || "",
    email: initialData?.email || "",
    course: initialData?.course || "ICT",
  });

  const [errors, setErrors] = useState({});

  const courses = [
    "ICT",
    "Computer Science",
    "Business IT",
    "Software Engineering",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validate = () => {
    let tempErrors = {};
    if (!formData.firstName.trim())
      tempErrors.firstName = "First Name is required";
    if (!formData.secondName.trim())
      tempErrors.secondName = "Second Name is required";
    if (!formData.admissionNumber.trim())
      tempErrors.admissionNumber = "Admission Number is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid";
    }
    if (!formData.course) tempErrors.course = "Course is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="card shadow">
      <div className="card-header bg-primary text-white">
        <h4>{submitLabel || "Student Form"}</h4>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          {/* First Name */}
          <div className="mb-3">
            <label htmlFor="firstName" className="form-label">
              First Name
            </label>
            <input
              type="text"
              name="firstName"
              id="firstName"
              className={`form-control ${errors.firstName ? "is-invalid" : ""}`}
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Enter first name"
            />
            {errors.firstName && (
              <div className="invalid-feedback">{errors.firstName}</div>
            )}
          </div>

          {/* Second Name */}
          <div className="mb-3">
            <label htmlFor="secondName" className="form-label">
              Second Name
            </label>
            <input
              type="text"
              name="secondName"
              id="secondName"
              className={`form-control ${errors.secondName ? "is-invalid" : ""}`}
              value={formData.secondName}
              onChange={handleChange}
              placeholder="Enter second name"
            />
            {errors.secondName && (
              <div className="invalid-feedback">{errors.secondName}</div>
            )}
          </div>

          {/* Admission Number */}
          <div className="mb-3">
            <label htmlFor="admissionNumber" className="form-label">
              Admission Number
            </label>
            <input
              type="text"
              name="admissionNumber"
              id="admissionNumber"
              className={`form-control ${
                errors.admissionNumber ? "is-invalid" : ""
              }`}
              value={formData.admissionNumber}
              onChange={handleChange}
              placeholder="e.g., ICT2026/001"
            />
            {errors.admissionNumber && (
              <div className="invalid-feedback">{errors.admissionNumber}</div>
            )}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              id="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email address"
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

          {/* Course */}
          <div className="mb-3">
            <label htmlFor="course" className="form-label">
              Course
            </label>
            <select
              name="course"
              id="course"
              className={`form-select ${errors.course ? "is-invalid" : ""}`}
              value={formData.course}
              onChange={handleChange}
            >
              <option value="">Select Course</option>
              {courses.map((course, index) => (
                <option key={index} value={course}>
                  {course}
                </option>
              ))}
            </select>
            {errors.course && (
              <div className="invalid-feedback">{errors.course}</div>
            )}
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn btn-success">
            {submitLabel || "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default StudentForm;
