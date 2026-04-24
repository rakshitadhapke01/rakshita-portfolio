import React from 'react';

const Hero = () => {
  return (
    <div className="position-relative pt-5 pb-5 mt-5 mb-4">
      <div className="d-flex flex-column flex-md-row align-items-center justify-content-between">

        {/* Left Side Content */}
        <div className="flex-grow-1 pe-md-5 mb-5 mb-md-0">
          <div className="d-flex align-items-center flex-wrap gap-2 mb-3">
            <h5 className="mb-0 text-light fw-semibold">Hello! I'm</h5>
            <h1 className="mb-0 text-gradient display-3 fw-bold">
              Rakshita
            </h1>
          </div>

          <h4 className="text-white mb-4 d-flex align-items-center gap-2">
            Frontend UI/UX Developer
            <i className="bi bi-stars" style={{ color: '#A855F7' }}></i>
          </h4>

          <ul className="list-unstyled mb-5">
            {['Creating robust and scalable web applications.', 'User-Centered workflow and responsive design.', 'Translating UI concepts into scalable code.'].map((text, idx) => (
              <li key={idx} className="d-flex align-items-center py-1">
                <i className="bi bi-check me-3" style={{ color: '#EC4899', fontSize: '1.25rem' }}></i>
                <span className="text-light-secondary">{text}</span>
              </li>
            ))}
          </ul>

          <div className="d-flex flex-column flex-sm-row gap-3 align-items-sm-center">
            <a 
              href="/Rakshita_Resume.pdf"
              target="_blank"
              download="Rakshita_Resume.pdf"
              className="btn btn-gradient btn-lg text-decoration-none"
            >
              <i className="bi bi-download"></i> Download CV
            </a>
          </div>
        </div>

        {/* Right Side Visual / Graphic */}
        <div className="flex-grow-1 d-none d-md-flex justify-content-end position-relative">
          <div className="rounded-circle d-flex align-items-center justify-content-center" style={{
            width: '400px', height: '400px',
            background: 'radial-gradient(circle, rgba(168,85,247,0.2) 0%, rgba(236,72,153,0.0) 70%)'
          }}>
            <div className="rounded-circle d-flex align-items-center justify-content-center position-relative" style={{
              width: '320px', height: '320px', border: '2px dashed rgba(255,255,255,0.1)'
            }}>
              {/* Badge */}
              <div className="position-absolute bg-paper rounded-pill badge-spin" style={{
                top: '40px', left: '-20px', border: '1px solid rgba(255,255,255,0.1)',
                padding: '12px 24px', zIndex: 2
              }}>
                <span className="fw-semibold text-white m-0">Hello 👋</span>
              </div>
              <div className="rounded-circle w-100 h-100" style={{
                backgroundImage: 'url("/profile.jpg")',
                backgroundSize: 'cover', backgroundPosition: 'center'
              }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Tilted Marquee Ribbon */}
      <div className="position-absolute w-100 py-3 d-flex justify-content-center gap-3 gap-md-5 flex-wrap overflow-hidden" style={{
        left: 0, bottom: '-50px',
        background: 'linear-gradient(90deg, #A855F7 0%, #EC4899 100%)',
        transform: 'rotate(-2deg) scale(1.1)', zIndex: -1,
        boxShadow: '0 0 30px rgba(236, 72, 153, 0.4)'
      }}>
        {['WEB DESIGN', 'UI/UX DESIGN', 'REACT DEVELOPMENT', 'WEB INTERFACE'].map((txt, i) => (
          <span key={i} className="text-white fw-bold" style={{ letterSpacing: '0.1em' }}>
            ◆ {txt}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Hero;
