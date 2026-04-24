import React from 'react';

const Contact = () => {
  return (
    <div className="mx-auto mt-5 pt-3" style={{ maxWidth: '800px' }}>
      <div className="text-center mb-5 pb-4">
        <h2 className="text-white fw-bold mb-3 display-5">
          <span className="text-gradient">
            Say Hi!
          </span> and tell me about <br/> your idea
        </h2>
        <p className="text-light-secondary fs-5">I'm available for freelance work and full-time inquiries.</p>
      </div>

      <div className="row g-4 mb-5 pb-3">
        <div className="col-12 col-sm-6">
          <div className="form-group">
            <label className="custom-label mb-1">Name :</label>
            <input type="text" className="form-control custom-input" />
          </div>
        </div>
        <div className="col-12 col-sm-6">
          <div className="form-group">
            <label className="custom-label mb-1">Email :</label>
            <input type="email" className="form-control custom-input" />
          </div>
        </div>
        <div className="col-12">
          <div className="form-group">
            <label className="custom-label mb-1">Project details :</label>
            <textarea className="form-control custom-input" rows="3"></textarea>
          </div>
        </div>
      </div>

      <p className="text-light-secondary mb-3">What are you interested in?</p>
      <div className="d-flex flex-wrap gap-3 mb-5 pb-4">
        {['UI/UX Design', 'Frontend React', 'Enterprise Tools', 'Web Applications', 'Dashboard Design'].map((chip, idx) => (
          <div key={idx} className="rounded-pill px-4 py-2" style={{ 
            border: '1px solid rgba(255,255,255,0.2)', color: '#A1A1AA', cursor: 'pointer', transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#A855F7'; e.currentTarget.style.color = '#FAFAFA'; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = '#A1A1AA'; }}
          >
            {chip}
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-end align-items-center mb-5">
        <button className="btn btn-gradient btn-lg fw-semibold px-5 border-0" style={{ paddingTop: '16px', paddingBottom: '16px' }}>
          Send message Now
        </button>
      </div>

      <div className="d-flex justify-content-between pt-4 mt-5" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <span className="text-light-secondary fs-6 mb-0">rakshitadhapke01@gmail.com</span>
        <span className="text-light-secondary fs-6 mb-0">© {new Date().getFullYear()} Rakshita Mahant</span>
      </div>
    </div>
  );
};

export default Contact;
