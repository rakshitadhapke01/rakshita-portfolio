import React from "react";

const offerings = [
  {
    title: "Frontend Development",
    icon: "bi-code-slash",
    desc: "Building scalable and high-performance web applications using React.js and Next.js with modern UI practices.",
  },
  {
    title: "UI/UX Design",
    icon: "bi-palette",
    desc: "Creating intuitive user experiences through Figma wireframing, prototyping, and pixel-perfect interface design.",
  },
  {
    title: "Dashboards & Helpdesks",
    icon: "bi-layout-text-window-reverse",
    desc: "Designing and developing responsive dashboards and helpdesk systems with real-time insights, streamlined workflows, and user-friendly interfaces.",
  },
];

const Skills = () => {
  return (
    <div>
      {/* Header */}
      <div className="d-flex align-items-center gap-2 mb-2">
        <h3 className="text-light-secondary mb-0" style={{ fontSize: '0.9rem' }}>SERVICES</h3>
      </div>

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-5 pb-3">
        <h2 className="text-white mb-0 display-6 fw-bold">WHAT I'M OFFERING</h2>

        <p className="text-light-secondary mb-0" style={{ maxWidth: '300px', textAlign: 'left' }}>
          I utilize the latest modern web technologies to bring vivid design concepts to life perfectly.
        </p>
      </div>

      {/* Cards container: Single row, scroll on mobile */}
      <div className="d-flex flex-nowrap gap-4 hide-scrollbar" style={{ 
        overflowX: 'auto', 
        scrollSnapType: 'x mandatory',
        paddingBottom: '20px'
      }}>
        {offerings.map((item, index) => (
          <div key={index} className="flex-shrink-0" style={{
            width: 'calc(33.333% - 1rem)', 
            minWidth: '280px',
            scrollSnapAlign: 'start'
          }}>
            <div className="bg-paper d-flex flex-column h-100 position-relative p-4 p-md-5 rounded-4" style={{
              border: '1px solid rgba(255,255,255,0.05)',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'none'}
            >
              {/* Top Gradient */}
              <div className="position-absolute top-0 start-0 end-0 rounded-top-4" style={{
                height: '3px',
                background: 'linear-gradient(90deg, #A855F7, #EC4899)'
              }}></div>

              {/* Icon */}
              <div className="rounded-circle d-flex align-items-center justify-content-center mb-4" style={{
                width: '50px', height: '50px', border: '1px solid rgba(255,255,255,0.1)'
              }}>
                <i className={`bi ${item.icon} text-light fs-4`}></i>
              </div>

              {/* Title */}
              <h5 className="text-white fw-semibold mb-3">{item.title}</h5>

              {/* Description */}
              <p className="text-light-secondary flex-grow-1 mb-0" style={{ lineHeight: 1.6 }}>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;