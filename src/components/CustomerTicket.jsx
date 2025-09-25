import React from 'react';

const CustomerTicket = ({ ticket, handleCustomerTicket }) => {


    return (
        <>

            <div onClick={() => handleCustomerTicket(ticket)} className="bg-white shadow-sm p-4 rounded-md">
                <div className="flex justify-between items-center ">
                    <h2 className=' font-bold'>{ticket.title}</h2>
                    <div className={` whitespace-nowrap text-sm ${ticket.status == 'Open' ? 'bg-[#B9F8CF] text-[#0B5E06] w-[88px]' : 'bg-[#F8F3B9] text-[#9C7700]'} rounded-full py-2 px-4 text-green-100'`}><i className={`fa-solid fa-circle  ${ticket.status == 'Open' ? 'text-[#02A53B]' : 'text-[#FEBB0C]'} `}></i>{ticket.status}</div>
                </div>
                <p className='mt-2 mb-4 text-[#627382]'>{ticket.description}</p>
                <div className="flex justify-between text-[#627382]">
                    <span className='my-4'>#<span>{ticket.id}</span>
                        <span className={`ml-4 ${ticket.priority == 'HIGH PRIORITY' ? 'text-[#F83044]' : ticket.priority == 'MEDIUM PRIORITY' ? 'text-[#FEBB0C]' : 'text-[#02A53B]'}`}>{ticket.priority}</span>
                    </span>
                    <span className='my-4'>{ticket.customer}<span><i class="fa-solid fa-calendar-days mx-2"></i></span>
                        <span className=''>{ticket.createdAt} </span>
                    </span>
                </div>

            </div>
        </>

    );
};

export default CustomerTicket;