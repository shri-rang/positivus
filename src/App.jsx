import React from 'react';
import './App.css';
import BasicGrid from './components/BasicGrid';
import ResponsiveGrid from './components/ResponsiveGrid';
import GridAreas from './components/GridAreas';
import SpanningGrid from './components/SpanningGrid';
import DashboardGrid from './components/Dashboard';
import AboutUs from './components/AboutUs';
import NavBar from './components/NavBar';
import Services from './components/Services';
import Grid from './components/grid';
import ThingsCard from './subComponets/ThingsCard';

function App() {
  return (
    <div
    style={{
     padding: "0 40px"
    }}
    >
      <NavBar />
      <AboutUs />
      {/* <Grid /> */}
      <Services />
      <ThingsCard />
      {/* <BasicGrid />
      <SpanningGrid />
      <ResponsiveGrid />
      <GridAreas />
      <DashboardGrid /> */}
    </div>
  );
}

export default App;

