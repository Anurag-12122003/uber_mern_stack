import React from 'react'
import { Link } from 'react-router-dom'

const Riding = () => {
    return (
        <div className='h-screen'>
            <Link to={'/home'} className="fixed size-10 bg-white flex items-center justify-center top-2 right-2 rounded-full"><i className='text-lg font-medium ri-home-4-line'></i></Link>
            <div className="h-1/2">
                <img className='w-full h-full object-cover' src={'mapgif.gif'} alt="" />
            </div>
            <div className="h-1/2 p-3">
                <div className="flex justify-between items-centern p-2">
                    <img src={'p.jpg'} alt="car" className='size-18 rounded-full' />
                    <div className="text-right">
                        <h2 className='font-medium text-lg '>Sarthak</h2>
                        <h4 className='text-xl font-medium -mt-2 -mb-1'>UP78 JH-1234</h4>
                        <p className='text-gray-500 text-sm'>White Suzuki Swift</p>
                    </div>
                </div>

                <div className="flex flex-col gap-2 justify-between items-center">
                    <div className="w-full flex flex-col">
                        
                        <div className="flex items-center gap-5 p-3 border-b"><i className='text-lg ri-map-pin-fill'></i>
                            <div >
                                <h3 className='text-lg font-medium'>22/540, 54nd Street</h3>
                                <p className='text-gray-500 text-sm -mt-1'> San Francisco, CA</p>
                            </div>
                        </div>


                        <div className="flex items-center gap-5 p-3 "><i className='text-lg ri-currency-line'></i>
                            <div >
                                <h3 className='text-lg font-medium'>$10</h3>
                                <p className='text-gray-500 text-sm -mt-1'> Cash Cash</p>
                            </div>
                        </div>
                    </div>
                </div>
                <button className="w-full mt-5 bg-green-500 text-white font-semibold p-2 rounded-xl">Make Payment</button>
            </div>
        </div>
    )
}

export default Riding