import React, { use } from 'react';
import Container from './Container';
import CustomerTicket from './CustomerTicket';

const IssuesManagement = ({ ticketsPromise, setProgress, inProgress }) => {
    const CustomerTickets = use(ticketsPromise)

    const handleCustomerTicket = (ticket) => {
        ticket.status = 'In- Progress'
        const newData = [...inProgress, ticket]
        setProgress(newData)

    }


    return (

        <Container>
            <div className='grid grid-cols-11 gap-4'>
                <div className=" col-span-8">
                    <h2 className='text-2xl font-semibold mb-4'>Customer Tickets</h2>
                    <div className="grid grid-cols-2 gap-3">
                        {
                            CustomerTickets.map((ticket,) => <CustomerTicket
                                ticket={ticket}
                                key={ticket.id}
                                handleCustomerTicket={handleCustomerTicket}
                            ></CustomerTicket>)
                        }

                    </div>
                </div>

                <div className="col-span-3 ">

                    <h2 className='text-2xl font-semibold mb-4'>Task Status</h2>
                    <div className="bg-white p-4 shadow-md rounded-md grid grid-cols-1 gap-2">
                        <div className=" border rounded-md bg-gray-100 p-3 border-gray-300">
                            <h1 className='font-medium'>Payment Failed - Card Declined</h1>
                            <button className='mt-4 w-full bg-[#02A53B] text-white py-3 px-4 rounded-lg'>Complete</button>
                        </div>

                    </div>

                    <h2 className='text-2xl mt-10 font-semibold'>Resolved Task</h2>
                    <div className="bg-white shadow-md rounded-md ">
                        <div className="p-4">
                            <h1 className='mt-4 w-full bg-[#E0E7FF] py-3 px-4 rounded-lg'
                            >Payment Failed - Card Declined</h1>

                        </div>

                    </div>


                </div>

            </div>
        </Container >
    );
};

export default IssuesManagement;