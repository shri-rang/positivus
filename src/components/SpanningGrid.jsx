import React from 'react'

import '../App.css'

function SpanningGrid() {
  return (
     <section>
        <h2>2. Spanning Column </h2>
       
        <div  className='grid-span' >
           <div className='item1' >
              1 (span 2)
           </div>
           <div>2</div>
           <div>3</div>
           <div>4</div>
        </div>


     </section>
  )
}

export default SpanningGrid