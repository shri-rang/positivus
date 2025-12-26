import React from 'react'

import ServiceCard from '../subComponets/ServiceCard'
import arrowIcon from '../assets/arrowicon.svg'
import magnifierIcon from '../assets/magnifier.svg'
import "../App.css"
function Services() {
  return (
    <div>
        <div
         style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: '',
            textAlign: 'center'
         }}
        >
            <h1
             style={{
                fontSize: '40px',
                backgroundColor : '#B9FF66',
                borderRadius: '14px',
                padding: '10px 10px',
                // color: '#B9FF66'
             }}
            >Services</h1>
            <p
             style={{
                fontSize: '18px',
                textAlign: 'left',
                marginLeft: '20px',
             }}>
               At our digital marketing agency, we offer a range of services to <br/> help businesses grow and succeed online. These services include:</p>
        </div>

         <div
        style={{
           display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(650px, 1fr))',
          gap: '16px',
          padding: '20px',
        }}
      //   "grid-container"
         // {{
         //    display: 'grid',
         //    gridTemplate: 'minmax(50%, 50%) auto minmax(50%, 50%) / minmax(50%, 50%) auto minmax(50%, 50%)',
         //    gridGap: '20px',            
         // }}
         >
          <ServiceCard
           title="Search engine "
           subtitle="optimization"
           bgcolor="#F3F3F3"
           textbgcolor="#B9FF66"
           icon={arrowIcon}
           img={magnifierIcon}
          />
            
          <ServiceCard
           title="Pay-per-click "
           subtitle="advertising"
           bgcolor="#B9FF66"
           textbgcolor="#FFFFFF"
           icon={arrowIcon}
           img={magnifierIcon}
          />
            
          <ServiceCard
           title="Social Media"
           subtitle="Marketing"
           bgcolor="#191A23"
           textbgcolor="#FFFFFF"
           icon={arrowIcon}
           img={magnifierIcon}
          />
            
          <ServiceCard
           title="Email "
           subtitle="Marketing"
           bgcolor="#F3F3F3"
           textbgcolor="#B9FF66"
           icon={arrowIcon}
           img={magnifierIcon}
          />
            
          {/* <ServiceCard
           title="Search engine "
           subtitle="optimization"
           bgcolor="#F3F3F3"
           textbgcolor="#B9FF66"
           icon={arrowIcon}
           img={magnifierIcon}
          /> */}

           <ServiceCard
           title="Content"
           subtitle="Creation"
           bgcolor="#B9FF66"
           textbgcolor="#FFFFFF"
           icon={arrowIcon}
           img={magnifierIcon}
          />

           <ServiceCard
           title="Analytics and "
           subtitle="Tracking"
           bgcolor="#191A23"
           textbgcolor="#B9FF66"
           icon={arrowIcon}
           img={magnifierIcon}
          />

         </div>
        
 


   
    </div>
  )

  
}
const gridContainerStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
  gap: '16px',
  padding: '20px',
};

export default Services