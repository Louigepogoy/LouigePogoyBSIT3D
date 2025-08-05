import React from 'react';

function Skills() {
  const skills = ['HTML', 'CSS', 'JavaScript', 'React'];

  return (
    <div className="skills">
      <h3>MY Skills:</h3>
      <ul>
        {skills.map((skill, index) => <li key={index}>{skill}</li>)}
      </ul>
    </div>
  );
}

export default Skills;
