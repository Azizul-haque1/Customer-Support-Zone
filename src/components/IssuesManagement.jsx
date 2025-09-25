import React, { use, useState } from 'react';
import Container from './Container';
import CustomerTicket from './CustomerTicket';

const IssuesManagement = ({ ticketsPromise, setProgress, inProgress, resolve, setResolve }) => {
    const initialData = use(ticketsPromise)
    const [updateTickets, setUpdateTickets] = useState(initialData)

    const handleCustomerTicket = (ticket) => {
        const findProgress = inProgress.find(prog => ticket.id === prog.id)
        if (findProgress) {
            return alert('Already In-Progress...')
        }
        ticket.status = 'In- Progress'
        const newData = [...inProgress, ticket]
        setProgress(newData)

    }

    const handleResolve = (id) => {
        const solve = inProgress.find(prog => id === prog.id)
        solve.status = "Completed"
        const data = [...resolve, solve]
        setResolve(data)
        console.log(data);
        const filterTickets = inProgress.filter(prog => prog.id !== solve.id)
        setProgress(filterTickets)
        const newUpdate = updateTickets.filter(f => f.id !== solve.id)
        setUpdateTickets(newUpdate)

        // 


        // if (findProgress) {
        //     return alert('Already In-Progress...')
        // }
        // solve.status = 'Completed'
        // const newData = [...inProgress, ticket]
        // setProgress(newData)


    }




    return (

        <Container>
            <div className='grid grid-cols-11 gap-4'>
                <div className=" col-span-8">
                    <h2 className='text-2xl font-semibold mb-4'>Customer Tickets</h2>
                    <div className="grid grid-cols-2 gap-3">
                        {
                            updateTickets.map((ticket,) => <CustomerTicket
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
                        {
                            inProgress.map(progress => {
                                return (
                                    <div className=" border rounded-md bg-gray-100 p-3 border-gray-300">
                                        <h1 className='font-medium'>{progress.title}</h1>
                                        <button onClick={() => handleResolve(progress.id)} className='mt-4 w-full bg-[#02A53B] text-white py-3 px-4 rounded-lg'>Complete</button>

                                    </div>

                                )
                            })


                        }
                    </div>

                    <h2 className='text-2xl mt-10 font-semibold'>Resolved Task</h2>
                    <div className="bg-white shadow-md rounded-md grid grid-cols-1 p-4 gap-2 mb-4 ">
                        {

                            resolve.map(solve => {
                                return (
                                    <div className="">
                                        <h1 className='w-full bg-[#E0E7FF] p-2 rounded-lg'
                                        >{solve.title}</h1>
                                    </div>

                                )
                            })
                        }
                    </div>
                </div>

            </div>
        </Container >
    );
};

export default IssuesManagement;