import React from 'react';

const CustomerTicket = ({ ticket }) => {
    console.log(ticket);
    return (
        <>

            <div className="bg-white shadow-sm p-4 rounded-md">
                <div className="flex justify-between ">
                    <h2 className='text-[18px] font-bold'>Login Issues - Can't Access Account</h2>
                    <span className=' bg-green-300 rounded-full py-2 px-4 text-green-100'><i class="fa-solid fa-circle"></i>Open</span>
                </div>
                <p className='mt-2 mb-4 text-[#627382]'>Customer cannot download their January invoice from the billing section. The download button is...</p>
                <div className="flex justify-between text-[#627382]">
                    <span className='my-4'>#<span>1003</span>
                        <span className='ml-4 text-yellow-600
                                    '>MEDIUM PRIORITY</span>
                    </span>
                    <span className='my-4'>Michael Brown<span><i class="fa-solid fa-calendar-days mx-2"></i></span>
                        <span className=''>MEDIUM </span>
                    </span>
                </div>

            </div>
        </>

    );
};

export default CustomerTicket;