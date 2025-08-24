import React from 'react'

const LocationSearchPanel = (props) => {
  
  const locationArray=[
    "220, 22nd Street, San Francisco, CA",
    "221, 23nd Street, San Francisco, CA",
    "222, 24nd Street, San Francisco, CA",
    "223, 25nd Street, San Francisco, CA",
  ];
  return (
    
    <div>
      {locationArray.map(function(elment,idx){
        return(
          <div key={idx} onClick={()=>{
            props.setvehiclePanel(true);
            props.setUp(false);
          }} className="flex gap-4 border-2 p-3 border-gray-50 active:border-gray-950 rounded-2xl items-center my-2 justify-start">
            <h2 className="bg-gray-50 h-8 flex items-center justify-center w-12 rounded-full"><i className='ri-map-pin-fill'></i></h2>
            <h4 className='font-medium'>{elment}</h4>
          </div>
        )
      })}
    </div>
  )
}

export default LocationSearchPanel