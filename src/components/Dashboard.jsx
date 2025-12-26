import React from 'react';
import '../App.css';

export default function DashboardGrid() {
  return (
    <section>
      <h2>5. Dashboard Layout</h2>
      <div className="dashboard">
        <div className="nav">Nav</div>
        <div className="sidebar">Sidebar</div>
        <div className="main">Main Content</div>
        <div className="footer">Footer</div>
      </div>
    </section>
  );
}
