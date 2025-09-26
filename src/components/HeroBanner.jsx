import React from 'react';
import Container from './Container';
import vectorImg from '../assets/vector1.png'


const HeroBanner = ({ inProgress, resolve }) => {
    return (
        <div className='my-20'>
            <Container>
                <div className=" flex flex-col md:flex-row md:p-0 p-4 gap-3 justify-between">
                    <div className="w-full relative">
                        <div className={`flex flex-col  items-center justify-center py-10 w-full text-white bg-linear-310 from-[#422AD5] to-[#9F62F2] rounded-md gap-4`}>
                            <h2 className='text-2xl'>In-Progress</h2>
                            <p className='text-6xl'>{inProgress.length}</p>
                            <img className=' h-full left-0 absolute' src={vectorImg} alt="" />
                            <img className=' h-full  absolute right-0 rotate-y-180' src={vectorImg} alt="" />
                        </div>
                    </div>
                    <div className="w-full relative">
                        <div className={`flex flex-col  items-center justify-center py-10 w-full text-white bg-linear-310 from-[#54CF68] to-[#00827A] rounded-md gap-4`}>
                            <h2 className='text-2xl'>Resolved</h2>
                            <p className='text-6xl'>{resolve.length}</p>
                            <img className='h-full  left-0 absolute' src={vectorImg} alt="" />
                            <img className=' h-full absolute right-0 rotate-y-180' src={vectorImg} alt="" />
                        </div>
                    </div>



                </div>


            </Container>

        </div>
    );
};

export default HeroBanner;