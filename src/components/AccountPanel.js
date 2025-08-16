import React from 'react';

export default function AccountPanel({ onClose }) {
  return (
    <>
      {/* Backdrop */}
      <div 
        className="account-panel-backdrop" 
        onClick={onClose}
      />

      {/* Panel */}
      <div className="account-panel">
        <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
          <h5 className="m-0">Account</h5>
          <button className="btn-close" onClick={onClose}></button>
        </div>

        <div className="p-3 d-flex flex-column align-items-center justify-content-center" style={{ height: 'calc(100% - 56px)' }}>
          <a href="/login" className="btn btn-outline-primary mb-3" style={{ width: '200px' }}>Login</a>
          <a href="/register" className="btn btn-outline-secondary" style={{ width: '200px' }}>Register</a>
        </div>
      </div>

      {/* Styles */}
      <style>{`
        .account-panel-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 999;
        }
        .account-panel {
          position: fixed;
          top: 0;
          right: 0;
          width: 50%;
          max-width: 400px;
          height: 100%;
          background: white;
          z-index: 1000;
          box-shadow: -2px 0 10px rgba(0,0,0,0.1);
          animation: slideIn 0.3s ease;
        }
        @keyframes slideIn {
          from { right: -100%; }
          to { right: 0; }
        }
      `}</style>
    </>
  );
}
