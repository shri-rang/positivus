import React from 'react'

function NavBar() {
  return (
    <div
     style={{
        display: 'flex',
        // alignItems: 'center',
        justifyContent : 'space-between',
        position: 'fixed',
        width: '90%',
        top: 30,
        
     }}
    >
        <ul
         style={{
            display: 'flex',
            listStyle: 'none',
            fontSize: 20,
            gap: 40
         }}
        >
            <li>About us</li>
            <li>Services</li>
            <li>Use Cases</li>
            <li>Pricing</li>
            <li>Blog</li>
        </ul>
        <button
         style={{
            border:1,
            border: "2px solid black",
            width: "251px",
            borderRadius: 14,
            backgroundColor: "white"

         }}
        >Request a quote</button>
    </div>
  )
}

export default NavBar