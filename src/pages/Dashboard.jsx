import "./Dashboard.css";
import Sidebar from "../Components/Sidebar.jsx";
import Header from "../Components/Header.jsx";
import SearchBar from "../Components/SearchBar.jsx";
import Statistics from "../Components/Statistics.jsx";
import CandidatesPage from "../Components/CandidatesPage.jsx";
import candidates from "../data/candidates.js";
import { useState } from "react";

function Dashboard() {
  const [searchWord, setSearchWord] = useState("");
  const [candidatesData, setCandidatesData] = useState(candidates);
  const [rejectModal, setRejectModal] = useState(null);

  const [filters, setFilters] = useState({
    position: "all",
    experience: "all",
    location: "all",
    status: "all",
  });

  const [selectedCandidate, setSelectedCandidate] = useState(null);

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <Sidebar setFilters={setFilters} />

      {/* Main Content */}
      <main className="main-content">

        <Header />

        <SearchBar setSearchWord={setSearchWord} />

        <Statistics />

        <CandidatesPage
          searchWord={searchWord}
          filters={filters}
          setSelectedCandidate={setSelectedCandidate}
           candidates={candidatesData}
        />

      </main>

{selectedCandidate && (
  <div
    className="modal-overlay"
    onClick={() => setSelectedCandidate(null)}
  >
    <div
      className="modal-card"
      onClick={(e) => e.stopPropagation()}
    >

      <button
        className="close-btn"
        onClick={() => setSelectedCandidate(null)}
      >
        &times;
      </button>

      <div className="modal-header">
        <div className="modal-avatar">
          {selectedCandidate.name.charAt(0)}
        </div>

        <h2>{selectedCandidate.name}</h2>
        <span className="candidate-email">
          {selectedCandidate.email}
        </span>
      </div>

      <hr className="modal-divider" />

      <div className="modal-body">
        <div className="detail-item">
          <span className="detail-label">Position</span>
          <span className="detail-value">
            {selectedCandidate.appliedPosition}
          </span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Experience</span>
          <span className="detail-value">
            {selectedCandidate.experience} Years
          </span>
        </div>
      </div>

      <div className="modal-actions">

        {/*  REJECT btn */}
       <button
  className="btn-reject"
  onClick={() => {
    setRejectModal(selectedCandidate);
    setSelectedCandidate(null);
  }}
>
  Reject Candidate
</button>

        {/*  ACCEPT btn*/}
        <button
          className="btn-accept"
          onClick={() => {
            setCandidatesData(prev =>
              prev.map(c =>
                c.id === selectedCandidate.id
                  ? { ...c, status: "Accepted" }
                  : c
              )
            );
            setSelectedCandidate(null);
          }}
        >
          Accept & Hire
        </button>

      </div>

    </div>
  </div>
)}

{rejectModal && (
  <div
    className="modal-overlay"
    onClick={() => setRejectModal(null)}
  >
    <div
      className="modal-card"
      onClick={(e) => e.stopPropagation()}
      style={{ padding: '24px', borderRadius: '12px', maxWidth: '500px', width: '100%' }}
    >
      <button
        className="close-btn"
        onClick={() => setRejectModal(null)}
      >
        &times;
      </button>

      <h2 style={{ marginBottom: '16px', color: '#333' }}>Reject Candidate</h2>

      <div style={{ marginBottom: '20px' }}>
        <label 
          htmlFor="reject-message" 
          style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#666' }}
        >
          Rejection Email Message:
        </label>
        <textarea
          id="reject-message"
          className="modal-textarea"
          rows={5}
          defaultValue={`Dear ${rejectModal.name},\n\nThank you for your application.\nUnfortunately, we will not proceed with your application at this time.`}
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: '8px',
            border: '1px solid #ccc',
            fontFamily: 'inherit',
            fontSize: '14px',
            resize: 'vertical',
            boxSizing: 'border-box'
          }}
        />
      </div>

      <div className="modal-actions" style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
        <button
          className="btn-reject"
          onClick={() => setRejectModal(null)}
          style={{ padding: '10px 16px', borderRadius: '6px', cursor: 'pointer' }}
        >
          Cancel
        </button>

        <button
          className="btn-accept"
          onClick={() => {
            setCandidatesData(prev =>
              prev.filter(c => c.id !== rejectModal.id)
            );
            setRejectModal(null);
          }}
          style={{ 
            padding: '10px 20px', 
            borderRadius: '6px', 
            backgroundColor: '#d9534f', 
            color: '#fff', 
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Send & Reject
        </button>
      </div>

    </div>
  </div>
)}
    </div>
  );
}

export default Dashboard;