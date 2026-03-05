import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { moduleAPI, studentAPI } from '../services/Api';

function ModuleSelection() {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedModule, setSelectedModule] = useState('');

  useEffect(() => {
    fetchModules();
  }, []);

  const fetchModules = async () => {
    try {
      const response = await moduleAPI.getAll();
      setModules(response.data);
    } catch (error) {
      setError('Error fetching modules');
    }
  };

  const handleModuleSelect = async (moduleId) => {
    setSelectedModule(moduleId);
  };

  const handleSubmit = async () => {
    if (!selectedModule) {
      setError('Please select a module');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await studentAPI.selectModule(studentId, selectedModule);
      navigate(`/payment/${studentId}/school_fees`);
    } catch (error) {
      setError(error.response?.data?.message || 'Error selecting module');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row">
      <div className="col-md-12">
        <div className="card">
          <div className="card-header bg-primary text-white">
            <h4 className="mb-0">Select Your Module</h4>
          </div>
          <div className="card-body">
            {error && (
              <div className="alert alert-danger">{error}</div>
            )}

            <div className="row">
              {modules.map((module) => (
                <div key={module._id} className="col-md-4 mb-4">
                  <div 
                    className={`card h-100 ${selectedModule === module._id ? 'border-primary border-3' : ''}`}
                    onClick={() => handleModuleSelect(module._id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="card-body">
                      <h5 className="card-title">{module.moduleName}</h5>
                      <h6 className="card-subtitle mb-2 text-muted">{module.moduleCode}</h6>
                      <p className="card-text">{module.description}</p>
                      <ul className="list-group list-group-flush">
                        <li className="list-group-item d-flex justify-content-between">
                          <span>Credits:</span>
                          <span className="fw-bold">{module.credits}</span>
                        </li>
                        <li className="list-group-item d-flex justify-content-between">
                          <span>Fee:</span>
                          <span className="fw-bold">₦{module.fee.toLocaleString()}</span>
                        </li>
                        <li className="list-group-item d-flex justify-content-between">
                          <span>Available Seats:</span>
                          <span className="fw-bold">{module.availableSeats}</span>
                        </li>
                      </ul>
                    </div>
                    {selectedModule === module._id && (
                      <div className="card-footer bg-primary text-white text-center">
                        Selected
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="d-grid gap-2 mt-4">
              <button
                onClick={handleSubmit}
                className="btn btn-primary btn-lg"
                disabled={loading || !selectedModule}
              >
                {loading ? 'Processing...' : 'Proceed to School Fees Payment'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ModuleSelection;