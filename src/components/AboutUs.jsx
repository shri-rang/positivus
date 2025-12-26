
import React from 'react'
import illu from '../assets/illustration.svg';
import LogoType from '../assets/Logotypes.svg';


function AboutUs() {
  return (
     
      
     <div
      // style={{}}
     >


         <div
    style={{
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      //  width: '80%',
      // height: '100vh',
      alignContent: 'space-between',
      justifyContent: 'space-between',
      // backgroundColor: '#282c34',
      color: 'white'
    }}
    >
       <div
        style={{
          width: '40%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          alignItems: 'flex-start',
          justifyContent: 'flex-start',

        }}
       >
          <h1
       style={{
        color: 'black'
       }}
        >Navigating the digital landscape for success</h1>

         <p
             style={{
        color: 'black'
       }}
         >
          Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
         </p>


         <button
          style={{
            border:1,
            border: "2px solid black",
            width: "251px",
            borderRadius: 14,
            backgroundColor: "black",
            color: 'white',
          }}
         >Book a consultation</button>
       </div>
    
      <img 
      style={{
        width: '40%',
        height: 500,
      }}
      src={illu} alt="React Logo" />



      

    </div>
     <img 
      style={{
        width: '100%',
        // height: 500,
      }}
      src={LogoType} alt="React Logo" />

     </div>

 
  )
}

export default AboutUs