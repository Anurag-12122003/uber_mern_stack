import React from 'react'

const ConfirmedRide = (props) => {
    return (
        <div>
            <h5 onClick={() => {
                props.setConfirm(false);
                
            }} className='p-1 w-full text-center text-gray-400 absolute  top-1 '><i className='ri-arrow-down-wide-line text-3xl'> </i></h5>

            <h3 className='text-2xl font-semibold mb-5'>Confirm your Ride</h3>
            <div className="flex flex-col gap-2 justify-between items-center">
                <img src={'p.jpg'} alt="car" className='size-25' />
                <div className="w-full flex flex-col">
                    <div className="flex items-center mt-2 gap-5 p-3 border-b-2"><i className='text-lg ri-map-pin-2-fill'></i>
                        <div >
                            <h3 className='text-lg font-medium'>220, 22nd Street</h3>
                            <p className='text-gray-500 text-sm -mt-1'> San Francisco, CA</p>
                        </div>
                    </div>


                    <div className="flex items-center gap-5 p-3 border-b-2"><i className='text-lg ri-map-pin-fill'></i>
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
                <button onClick={()=>{
                    props.setConfirm(false);
                    props.setvehicleFound(true);
                }} className="w-full mt-5 bg-green-500 text-white font-semibold p-2 rounded-full">Confirm</button>
            </div>
        </div>
    )
}

export default ConfirmedRide