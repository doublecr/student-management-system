import React, { useState, useEffect } from 'react';
import { studentAPI } from '../services/Api';

function StudentDashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await studentAPI.getAll();
      setStudents(response.data);
    } catch (error) {
      setError('Error fetching students');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (student) => {
    if (student.registrationFeePaid && student.schoolFeesPaid) {
      return <span className="badge bg-success">Completed</span>;
    } else if (student.registrationFeePaid && !student.schoolFeesPaid) {
      return <span className="badge bg-warning">Pending School Fees</span>;
    } else if (!student.registrationFeePaid) {
      return <span className="badge bg-danger">Pending Registration Fee</span>;
    }
  };

  if (loading) {
    return (
      <div className="text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header bg-primary text-white">
        <h4 className="mb-0">Student Dashboard</h4>
      </div>
      <div className="card-body">
        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        {students.length === 0 ? (
          <p className="text-center">No students registered yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Selected Module</th>
                  <th>Registration Fee</th>
                  <th>School Fees</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student._id}>
                    <td>{student.firstName} {student.lastName}</td>
                    <td>{student.email}</td>
                    <td>{student.phoneNumber}</td>
                    <td>
                      {student.selectedModule ? (
                        <>
                          <strong>{student.selectedModule.moduleCode}</strong>
                          <br />
                          <small>{student.selectedModule.moduleName}</small>
                        </>
                      ) : (
                        <span className="text-muted">Not selected</span>
                      )}
                    </td>
                    <td>
                      {student.registrationFeePaid ? (
                        <span className="text-success">✓ Paid</span>
                      ) : (
                        <span className="text-danger">✗ Pending</span>
                      )}
                    </td>
                    <td>
                      {student.schoolFeesPaid ? (
                        <span className="text-success">✓ Paid</span>
                      ) : (
                        <span className="text-danger">✗ Pending</span>
                      )}
                    </td>
                    <td>{getStatusBadge(student)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;