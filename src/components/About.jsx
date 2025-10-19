import './About.css';

/**
 * About Component
 * Displays information about the developer with stats and highlights
 * @returns {JSX.Element} About section with personal information
 */
const About = () => {
  // Portfolio statistics to display
  const stats = [
    { label: 'Years Experience', value: '5+' },
    { label: 'Projects Completed', value: '50+' },
    { label: 'Happy Clients', value: '30+' },
    { label: 'Awards Won', value: '10+' }
  ];

  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="section-header">
          <span className="section-badge">About Me</span>
          <h2 className="section-title">Crafting Digital Excellence</h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p className="about-paragraph">
              I'm a passionate developer and designer with a keen eye for creating 
              exceptional digital experiences.
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus officiis tempora ipsum quidem blanditiis suscipit officia, repudiandae eum, molestiae omnis expedita nobis sapiente dignissimos, fuga corrupti sunt aut hic deserunt.
              .
            </p>
            <p className="about-paragraph">
              I believe in the power of clean code, thoughtful design, and continuous 
              learning. Every project is an opportunity to push boundaries and create 
              something meaningful that makes a difference in people's lives.
            </p>
            <p className="about-paragraph">
              When I'm not coding, you'll find me exploring new technologies, contributing 
              to open-source projects, or sharing knowledge with the developer community.
            </p>

            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h4>Problem Solver</h4>
                  <p>Turning complex challenges into elegant solutions</p>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                  </svg>
                </div>
                <div>
                  <h4>Creative Thinker</h4>
                  <p>Blending aesthetics with functionality</p>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <div>
                  <h4>Team Player</h4>
                  <p>Collaborating to achieve shared goals</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
