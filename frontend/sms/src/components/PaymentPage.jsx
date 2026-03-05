import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { studentAPI } from '../services/Api';

function PaymentPage() {
  const { studentId, type } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const paymentDetails = {
    registration: {
      title: 'Registration Fee Payment',
      amount: '₦50,000',
      description: 'One-time registration fee',
    },
    school_fees: {
      title: 'School Fees Payment',
      amount: 'Variable',
      description: 'Module-based school fees',
    },
  };

  const handlePayment = async () => {
    setLoading(true);
    setError('');

    try {
      if (type === 'registration') {
        await studentAPI.payRegistration(studentId);
        setSuccess(true);
        setTimeout(() => {
          navigate(`/modules/${studentId}`);
        }, 2000);
      } else if (type === 'school_fees') {
        await studentAPI.paySchoolFees(studentId);
        setSuccess(true);
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Error processing payment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card">
          <div className="card-header bg-primary text-white">
            <h4 className="mb-0">{paymentDetails[type]?.title}</h4>
          </div>
          <div className="card-body">
            {error && (
              <div className="alert alert-danger">{error}</div>
            )}
            
            {success && (
              <div className="alert alert-success">
                Payment successful! Redirecting...
              </div>
            )}

            <div className="text-center mb-4">
              <h5>Amount: {paymentDetails[type]?.amount}</h5>
              <p className="text-muted">{paymentDetails[type]?.description}</p>
            </div>

            <div className="mb-4">
              <h6>Payment Summary:</h6>
              <ul className="list-group">
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Subtotal
                  <span>{paymentDetails[type]?.amount}</span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Tax
                  <span>₦0</span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center fw-bold">
                  Total
                  <span>{paymentDetails[type]?.amount}</span>
                </li>
              </ul>
            </div>

            <div className="d-grid gap-2">
              <button
                onClick={handlePayment}
                className="btn btn-success btn-lg"
                disabled={loading || success}
              >
                {loading ? 'Processing...' : 'Pay Now'}
              </button>
              
              <button
                onClick={() => navigate(-1)}
                className="btn btn-secondary"
                disabled={loading}
              >
                Cancel
              </button>
            </div>

            <div className="mt-4">
              <small className="text-muted">
                This is a demo payment system. No actual money will be charged.
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentPage;