import React from 'react';

const projects = [
  {
    title: 'CIDCO ,DPMS, MRSAC and MMRDA GIS Based Applications',
    desc: 'Developed and maintained high-performance GIS-based web applications using Experience Builder and Web AppBuilder. Focused on building responsive, data-intensive map interfaces to support urban planning and decision-making.',
    tag: 'GIS APPLICATIONS',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    align: 'left'
  },
  {
    title: 'DPMS, MRSAC Interactive Dashboards',
    desc: 'Designed and implemented scalable dashboards for enterprise use, enabling efficient visualization of large datasets. Improved usability and performance using React.js and optimized UI components.',
    tag: 'DASHBOARDS',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    align: 'right'
  },
  {
    title: 'Helpdesks',
    desc: 'Built responsive helpdesk applications including Ceinsys Helpdesk, EC Helpdesk, DPMS Helpdesk and  MMRDA Helpdesk. Enhanced user workflows and streamlined ticket management systems with clean UI and improved interaction design.',
    tag: 'ENTERPRISE APPS',
    img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
    align: 'left'
  },
  {
    title: 'Intranet & Travel Desk Applications',
    desc: 'Developed internal enterprise tools such as intranet portals and travel desk systems, focusing on usability, accessibility, and performance optimization for daily business operations.',
    tag: 'WEB APPLICATIONS',
    img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80',
    align: 'right'
  }
];

const Projects = () => {
  return (
    <div>
      <div className="text-center mb-5 pb-4">
        <h3 className="text-white mb-2">PROJECTS</h3>
        <p className="text-light-secondary m-0">
          Real-world projects demonstrating expertise in enterprise applications, GIS systems, and scalable frontend development.
        </p>
      </div>

      {projects.map((proj, idx) => (
        <div
          key={idx}
          className={`row align-items-center mb-5 pb-3 ${
            proj.align === 'right' ? 'flex-md-row-reverse' : ''
          }`}
          style={{ rowGap: '2rem' }}
        >
          {/* IMAGE */}
          <div className="col-12 col-md-6">
            <div
              className="rounded-4 overflow-hidden d-flex align-items-center justify-content-center w-100 bg-secondary"
              style={{ height: '400px' }}
            >
              <img
                src={proj.img}
                alt={proj.title}
                className="w-100 h-100 object-fit-cover"
              />
            </div>
          </div>

          {/* CONTENT */}
          <div className="col-12 col-md-6">
            <div
              className="d-inline-block rounded-pill px-3 py-1 mb-3"
              style={{ border: '1px solid rgba(255,255,255,0.2)' }}
            >
              <span
                className="text-white fw-semibold"
                style={{ fontSize: '0.8rem' }}
              >
                {proj.tag}
              </span>
            </div>

            <h3
              className="text-white mb-3 lh-sm"
              style={{
                fontSize: 'calc(1.8rem + 0.9vw)',
              }}
            >
              {proj.title}
            </h3>

            <p className="text-light-secondary mb-4 fs-5">
              {proj.desc}
            </p>

            {/* <button
              className="btn btn-link text-white fw-semibold p-0 text-decoration-none d-inline-flex align-items-center gap-2 border-0 rounded-0 pb-1"
              style={{ borderBottom: '2px solid #EC4899' }}
            >
              View Case Study <i className="bi bi-arrow-up-right"></i>
            </button> */}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Projects;