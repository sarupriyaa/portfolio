import React from 'react'

const Card = (props) => {
  return (
    <>
     <div className='product-card'>
        <img className='image1' src={props.image} alt="Projects" />
           <div style={{padding:"1.5rem"}}>
             <h4 style={{fontSize:"1.5rem", margin:"0 0 0.5rem 0"}}>{props.title}</h4>
               <p className='describe' style={{margin:"0.5rem 0", color:"black"}}>{props.describe}</p>
               <div className='web'>
                  <p style={{margin:"0.5rem 0", color:"orangered"}}>{props.react}</p>
                  <p style={{margin:"0.5rem 0", color:"orangered"}}>{props.css}</p>
               </div>
           </div>
        </div>
      </>
  )
}

export default Card
