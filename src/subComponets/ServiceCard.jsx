import React from 'react'
// import arrowIcon from '../assets/arrowicon.svg'
// import magnifierIcon from '../assets/magnifier.svg'



function ServiceCard({title, subtitle, bgcolor, textbgcolor, icon, img }) {
  return (

    <div
     style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        marginTop: '20px',
        backgroundColor: bgcolor,
        width: '500px',
        padding: '10px',
        alignContent: 'center',
        borderRadius: '45px',
        // border: '1px solid #000000',
        borderWidth: '1px 1px 6px 1px',
        borderStyle: 'solid',
        borderColor: '#000000',
     }}
    >
     
      <div
      style={{
        marginRight: '20px', }}
      >
        
        <h3
         style={{
                fontSize: '30px',
                backgroundColor : textbgcolor,
                borderRadius: '14px',
                padding: '10px 10px',
                margin: '0'
         }}
        >
          {title}</h3>
        <h3
         style={{
                fontSize: '30px',
                backgroundColor : textbgcolor,
                borderRadius: '14px',
                padding: '10px 10px',
                margin: '0'
         }}
        >
          {subtitle}</h3>
          {/* <h3
          style={{
            fontSize: '30px',
            backgroundColor: textbgcolor,
            borderRadius: '14px',
            padding: '10px 10px',
            margin: '0',
          }}
        >
          {title}
        </h3>
        <h3
          style={{
            fontSize: '30px',
            backgroundColor: textbgcolor,
            borderRadius: '14px',
            padding: '10px 10px',
            margin: '0',
          }}
        >
          {subtitle}
        </h3> */}

        <div
         style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            // justifyContent: 'space-between',
            textAlign: 'center',
            marginTop: '20px'
         }}
        >
               <img 
                style={{
                    width: '41px',
                    height: '41px',
                    marginRight: '8px'
                }}
                src={icon} alt="arrow icon" />
            <p
             style={{
                fontSize: '20px',
             }}
            >Learn more</p>
        </div>

      </div>

         <img 
                style={{
                    // width: '41px',
                    // height: '41px',
                    // marginRight: '8px'
                }}
                src={img} alt="arrow icon" />    
        
    </div>


  )
}

export default ServiceCard