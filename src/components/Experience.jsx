import React from 'react';

const expList = [
  {
    id: 1,
    title: 'Executive – UI/UX Developer',
    company: 'CSTechAI',
    span: 'Feb 2022 – Present',
  },
  {
    id: 2,
    title: 'Frontend Development',
    company:
      'Developed helpdesk systems, interactive dashboards, homepages, and GIS interfaces using Experience Builder and Web AppBuilder.',
    span: 'Key Projects',
  },
  {
    id: 3,
    title: 'Dashboard Engineer',
    company:
      'Built and optimized enterprise applications including Travel Desk, Intranet systems, and Ticketing/Helpdesk platforms.',
    span: 'Enterprise Solutions',
  },
  {
    id: 4,
    title: 'Bachelor of Engineering (Computer Technology)',
    company: 'Yeshwantrao Chavan College of Engineering',
    span: 'Graduated – 2022',
  },
];

const Experience = () => {
  return (
    <div>
      <div className="text-center mb-5 pb-3">
        <h3 className="text-white mb-2">EXPERIENCE</h3>
        <p className="text-light-secondary m-0">
          Proven expertise in transforming complex workflows into intuitive, user-friendly interfaces.
        </p>
      </div>

      <div className="mx-auto" style={{ maxWidth: '900px' }}>
        {expList.map((item, index) => (
          <div
            key={index}
            className="d-flex flex-column flex-sm-row align-items-sm-center py-4 border-bottom"
            style={{
              borderColor: 'rgba(255, 255, 255, 0.05)',
              transition: 'background-color 0.2s',
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.02)')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = 'transparent')
            }
          >
            {/* LEFT SECTION */}
            <div className="d-flex align-items-center gap-4 mb-3 mb-sm-0">
              <div
                className="bg-white text-dark rounded d-flex align-items-center justify-content-center fw-bold fs-5"
                style={{ width: '48px', height: '48px', minWidth: '48px' }}
              >
                {item.id}
              </div>
              <div>
                <h6 className="text-white fw-semibold mb-1 fs-5">
                  {item.title}
                </h6>
                <p className="text-light-secondary m-0">
                  {item.company}
                </p>
              </div>
            </div>

            {/* RIGHT SECTION */}
            <span className="text-light-secondary fw-semibold ms-sm-auto text-sm-end">
              {item.span}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;