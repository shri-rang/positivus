import React from 'react'
import smily from '../assets/smily.svg'

// import smily from 

function ThingsCard() {
  return (
    <div
     style={{ 
        display: 'flex',
        flexDirection : 'row',
        alignItems: 'center',
        // alignContent : 'center',
        // justifyItems : 'center',
        background: "#F3F3F3",
        borderRadius: 45,
        padding: '0 40px 0 40px',
        // width: '100%'
        //  height: '100vh'
        

      }}
    >
        <div
         style={{
            width: "60%"
         }}
        >
             <h3>Let’s make things happen</h3>
             <p
              style={{
                fontSize: 18
              }}
             >Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.</p>

             <button
              style={{
                background : "#000000",
                color: "white"
              }}
             >Get your free proposal</button>

        </div>


        <div>
            
                <img 
                style={{
                    width: '351px',
                    height: '341px',
                    marginRight: '8px'
                }}
                src={smily} alt="arrow icon" />

        </div>
        
    </div>
  )
}

export default ThingsCard