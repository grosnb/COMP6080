import React from 'react';

// Component that displays the presentation title/name
const Title = ({ title }) => {
  return (
    <h2 name='PresentationTitle' style={{ display: 'inline-block', marginRight: '20px' }}>{title}</h2>
  );
};

export default Title;
