import React from 'react';

const Terminal = ({ title, children, style }) => {
  return (
    <div className="terminal-window" style={style}>
      {title && (
        <div className="terminal-header">
          <span className="terminal-title">{title}</span>
        </div>
      )}
      <div className="terminal-body">
        {children}
      </div>
    </div>
  );
};

export default Terminal;
