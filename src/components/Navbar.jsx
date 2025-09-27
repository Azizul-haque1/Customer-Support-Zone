import React from 'react';
import Container from './Container';

const Navbar = () => {
    const navItems = ['Home', 'FAQ', 'Blog', 'Download', 'Contact']


    return (
        <div className="bg-white shadow-md py-4">
            <Container>
                <nav className='flex  items-center flex-col md:flex-row justify-between'>
                    <h2 className='text-2xl font-bold mb-4 md:mb-0'>CS — Ticket System</h2>
                    <div className="">
                        <ul className='flex flex-col md:flex-row gap-5  items-center'>
                            {navItems.map((item, i) => {
                                return (
                                    <li><a href='#' key={i} className=' cursor-pointer'>{item}</a></li>
                                )
                            })}

                            <button className='bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white font-bold py-3 px-4 rounded-md'><i className="fa-solid fa-plus"></i> New Ticket</button>
                        </ul>
                    </div>

                </nav>
            </Container>
        </div>
    );
};

export default Navbar;