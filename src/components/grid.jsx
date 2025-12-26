import React from 'react';
import "../App.css"

const items = Array.from({ length: 12 }, (_, i) => `Item ${i + 1}`);

function Grid() {
  return (
    <div className="grid-container">
      {items.map((item, index) => (
        <div className="grid-item" key={index}>
          {item}
        </div>
      ))}
    </div>
  );
}

export default Grid;




