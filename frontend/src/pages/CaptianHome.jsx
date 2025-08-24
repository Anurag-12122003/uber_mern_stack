import React from 'react';
import { Link } from 'react-router-dom'


const CaptianHome = () => {
  return (
    <div>
      <div className='h-screen'>
        <div className="fixed p-3 top-0 flex justify-between items-center w-screen z-10">
          <img className='size-12' src="data:image/png;base64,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" alt="" />
          <Link to={'/home'} className="size-10 bg-white flex items-center justify-center  rounded-full"><i className='text-lg font-medium ri-logout-box-r-line'></i></Link>

        </div>
        <div className="h-1/2">
          <img className='w-full h-full object-cover' src={'mapgif.gif'} alt="" />
        </div>
        <div className="h-1/2 p-3">
          <div className="">
            <div className="flex justify-between items-center p-2">
              <img className='size-12 rounded-full'  src="data:image/jpeg;base64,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" alt=""  />
              <h4 className="">Harsh gujral</h4>
            </div>
            <div className="">
              <h4>100 </h4>
              <p>Earned</p>
            </div>
          </div>
          <div className="flex gap-2 bg-yellow-200 p-2 rounded-xl mt-3">
            <div className="text-center">
              <i className='text-2xl font-medium ri-timer-2-line'></i>
              <h5 className="text-lg font-medium">10.2</h5>
              <p className='text-sm text-gray-600'>Hours Online</p>
            </div>
            <div className="text-center">
              <i className='text-2xl font-medium ri-speed-up-line'></i>
              <h5 className="text-lg font-medium">23 KM</h5>
              <p className='text-sm text-gray-600'>Total Distance</p>
            </div>
            <div className="text-center">
              <i className="text-2xl font-medium ri-booklet-line"></i>
              <h5 className="text-lg font-medium">2500</h5>
              <p className='text-sm text-gray-600'>Daily Income</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CaptianHome