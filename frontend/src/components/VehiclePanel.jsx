import React from 'react'

const VehiclePanel = (props) => {
  return (
    <div>
        <h5 onClick={()=>{
          props.setvehiclePanel(false);
        }} className='p-1 w-full text-center text-gray-400 absolute  top-1 '><i className='ri-arrow-down-wide-line text-3xl'> </i></h5>
        <div onClick={()=>{
            props.setConfirm(true);
            props.setvehiclePanel(false);
        }} className='flex justify-between mt-3 my-2 items-center active:border-black border-2 border-white  p-2 rounded-lg  w-full '>
          <img src={'grab.png'} alt="car png" className='size-15'/>
          <div className="">
            <h4 className='font-medium'>UberGo <span><i className="ri-user-3-fill"></i>4</span> </h4>
            <h5 className='font-medium'>2 min away</h5>
            <p className='text-gray-500 font-medium text-xs'>Affordable ,compact ride</p>
          </div>
          <h3 className='text-2xl font-semibold '>$10</h3>
        </div>

        <div onClick={()=>{
            props.setConfirm(true);
            props.setvehiclePanel(false);
        }} className='flex justify-between items-center active:border-black border-2 border-white  p-2 rounded-lg my-2 w-full '>
          <img src={'download.jpg'} alt="car png" className='size-15'/>
          <div className="">
            <h4 className='font-medium'>Uber Bike <span><i className="ri-user-3-fill"></i>1</span> </h4>
            <h5 className='font-medium'>2 min away</h5>
            <p className='text-gray-500 font-medium text-xs'>Affordable ,motor ride</p>
          </div>
          <h3 className='text-2xl font-semibold '>$3</h3>
        </div>

        <div onClick={()=>{
            props.setConfirm(true);
            props.setvehiclePanel(false);
        }} className='flex justify-between items-center active:border-black border-2 border-white  p-2 rounded-lg my-2 w-full '>
          <img src={'auto.jpg'} alt="car png" className='size-15'/>
          <div className="">
            <h4 className='font-medium'>Uber Auto <span><i className="ri-user-3-fill"></i>3</span> </h4>
            <h5 className='font-medium'>2 min away</h5>
            <p className='text-gray-500 font-medium text-xs'>Affordable ,motor ride</p>
          </div>
          <h3 className='text-2xl font-semibold '>$7</h3>
        </div>

        <div onClick={()=>{
            props.setConfirm(true);
            props.setvehiclePanel(false);
        }} className='flex justify-between items-center active:border-black border-2 border-white  p-2 rounded-lg my-2 w-full '>
          <img src={'p.jpg'} alt="car png" className='size-15'/>
          <div className="">
            <h4 className='font-medium'>Uber Premium <span><i className="ri-user-3-fill"></i>4</span> </h4>
            <h5 className='font-medium'>2 min away</h5>
            <p className='text-gray-500 font-medium text-xs'>Affordable ,Premium ride</p>
          </div>
          <h3 className='text-2xl font-semibold '>$14</h3>
        </div>
    </div>
  )
}

export default VehiclePanel