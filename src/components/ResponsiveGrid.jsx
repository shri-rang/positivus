import React from 'react'

import  '../App.css'

function ResponsiveGrid() {
  return (
    <section>
        <h2>3. Responsive Grid (auto-fit + minmax) </h2>
        <div className='grid-responsive' >
         {Array.from({length:10 }).map( (_,i)=> (  <div> Itme {i +1} </div> ) )}
        </div>
    </section>
  ) 
}

export default ResponsiveGrid