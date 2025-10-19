import { useState } from 'react';
import './Skills.css';

/**
 * Skills Component
 * Displays technical skills with filtering by category
 * @returns {JSX.Element} Skills section with filterable skill cards
 */
const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  // Skill filter categories
  const skillCategories = [
    { id: 'all', label: 'All Skills' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'tools', label: 'Tools' }
  ];

  // Complete list of skills with proficiency levels
  const skills = [
    { name: 'React', level: 80, category: 'frontend', icon: '⚛️' },
    { name: 'JavaScript', level: 90, category: 'frontend', icon: '🟨' },
    { name: 'CSS', level: 90, category: 'frontend', icon: '🎨' },
    { name: 'Tailwind CSS', level: 88, category: 'frontend', icon: '💨' },
    { name: 'Node.js', level: 82, category: 'backend', icon: '🟢' },
    { name: 'PostgreSQL', level: 75, category: 'backend', icon: '🐘' },
    { name: 'Git', level: 92, category: 'tools', icon: '📦' },
    { name: 'VS Code', level: 95, category: 'tools', icon: '💻' }
  ];

  // Filter skills based on selected category
  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <div className="section-header">
          <span className="section-badge">Skills & Expertise</span>
          <h2 className="section-title">What I Bring to the Table</h2>
          <p className="section-description">
            A diverse skill set honed through years of experience and continuous learning
          </p>
        </div>

        <div className="skills-filter">
          {skillCategories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {filteredSkills.map((skill, index) => (
            <div 
              key={skill.name} 
              className="skill-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="skill-header">
                <span className="skill-icon">{skill.icon}</span>
                <h3 className="skill-name">{skill.name}</h3>
              </div>
              <div className="skill-bar-container">
                <div 
                  className="skill-bar"
                  style={{ width: `${skill.level}%` }}
                >
                  <span className="skill-level">{skill.level}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="skills-cta">
          <p>Want to see these skills in action?</p>
          <button 
            className="btn btn-primary"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View My Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Skills;
