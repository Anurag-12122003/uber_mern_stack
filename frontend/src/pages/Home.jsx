import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import VehiclePanel from '../components/VehiclePanel';
import ConfirmedRide from '../components/ConfirmedRide';
import 'remixicon/fonts/remixicon.css';
import LocationSearchPanel from '../components/LocationSearchPanel';
import WaitForDriverPage from '../components/WaitForDriverPage';
import LookingForDriver from '../components/LookingForDriver';

const Home = () => {
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [up, setUp] = useState(false);
  const panelRef = useRef(null);
  const vehicleRef = useRef(null);
  const vehicleFoundRef = useRef(null);
  const waitingForDriverRef = useRef(null);

  const panelCloseRef = useRef(null);
  const [vehiclePanel, setvehiclePanel] = useState(false)
  const confirmRef = useRef(null);
  const [confirm, setConfirm] = useState(false)
  const [vehicleFound, setvehicleFound] = useState(false)
  const [waitingForDriverPage, setWaitingForDriverPage] = useState(false)

  const submitHandler = (e) => {
    e.preventDefault();
    console.log("Form submitted");

  }
  // for minor animation
  useGSAP(function () {
    if (up) {
      gsap.to(panelRef.current, {
        padding:24,
        duration: 0.5,
        height:"70%",

      });
      gsap.to(panelCloseRef.current, {

        rotate: 180,
      });
    } else {
      gsap.to(panelRef.current, {
        duration: 0.5,
        padding: 0,
        height: "0%",
      });
      gsap.to(panelCloseRef.current, {
        rotate: 0,
      });
    }
  }, [up])

  useGSAP(function () {
    if (vehiclePanel) {
      gsap.to(vehicleRef.current, {
        transform: "translateY(0)",
      })
    }
    else{
      gsap.to(vehicleRef.current, {
        transform: "translateY(100%)",
      })
    }   
  }, [vehiclePanel]);

  useGSAP(function () {
    if (confirm) {
      gsap.to(confirmRef.current, {
        transform: "translateY(0)",
      })
    }
    else{
      gsap.to(confirmRef.current, {
        transform: "translateY(100%)",
      })
    }
  },[confirm]);

  useGSAP(function () {
    if (vehicleFound) {
      gsap.to(vehicleFoundRef.current, {
        transform: "translateY(0)",
      })
    }
    else{
      gsap.to(vehicleFoundRef.current, {
        transform: "translateY(100%)",
      })
    }
  }, [vehicleFound]);

  useGSAP(function () {
    if (waitingForDriverPage) {
      gsap.to(waitingForDriverRef.current, {
        transform: "translateY(0)",
      })
    }
    else{
      gsap.to(waitingForDriverRef.current, {
        transform: "translateY(100%)",
      })
    }
  },[waitingForDriverPage]);
  return (
    <div className='relative h-screen overflow-hidden'>
      <img className='w-16  absolute left-5 top-5' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="" />

      <div className="h-screen w-screen">
        <img className='w-full h-full object-cover' src={'mapgif.gif'} alt="" />
      </div>

      <div className="flex flex-col justify-end h-screen top-0 absolute w-full ">
        <div className=" bg-white p-5 h-[30%] relative">
          <h5 ref={panelCloseRef} onClick={() => { setUp(false) }} className='absolute right-6 top-5 text-3xl text-gray-500'>
            {/* <i className="ri-arrow-up-wide-line"></i> */}
            <i className="ri-arrow-down-wide-line"></i>
          </h5>
          <h4 className='text-2xl font-semibold'>Find my trip</h4>
          <form onSubmit={(e) => {
            submitHandler(e);
          }}>
            <input onClick={() => { setUp(true) }} value={pickup} onChange={(e) => { setPickup(e.target.value) }} className='bg-[#eee] px-12 py-2 text-lg rounded-lg w-full mt-5' type="text" placeholder='Pickup Location' />
            <input onClick={() => { setUp(true) }} value={drop} onChange={(e) => { setDrop(e.target.value) }} className='bg-[#eee] px-12 py-2 text-lg rounded-lg w-full mt-3' type="text" placeholder='Enter Drop Location' />
            {/* <button type='submit'>Search</button> */}
          </form>

        </div>
        <div ref={panelRef} className=" bg-white ">
          <LocationSearchPanel  setUp={setUp}  setvehiclePanel={setvehiclePanel} />
        </div>

      </div>

      <div ref={vehicleRef} className="fixed w-full bottom-0 translate-y-full z-10 px-3 py-6 bg-white ">
        <VehiclePanel setConfirm={setConfirm} setvehiclePanel={setvehiclePanel} />
      </div>
      <div ref={confirmRef} className="fixed w-full bottom-0 translate-y-full z-10 px-3 py-6 pt-12 bg-white ">
        <ConfirmedRide setConfirm={setConfirm}  setvehicleFound={setvehicleFound}/>
      </div>

      <div ref={vehicleFoundRef} className="fixed w-full bottom-0 translate-y-full z-10 px-3 py-6 pt-12 bg-white ">
        <LookingForDriver setvehicleFound={setvehicleFound} />
      </div>

      <div ref={waitingForDriverRef}  className="fixed w-full bottom-0  z-10 px-3 py-6 pt-12 bg-white ">
        <WaitForDriverPage waitingForDriverPage={waitingForDriverPage} setWaitingForDriverPage={setWaitingForDriverPage} />
      </div>

      
    </div>
  )
}

export default Home