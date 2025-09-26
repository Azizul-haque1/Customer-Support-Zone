import React from 'react';
import Container from './Container';

const Footer = () => {
    return (
        <div className='bg-black pt-[60px]'>
            <Container>
                <footer className=''>
                    <div className=" p-4 md:p-0 grid md:grid-cols-5 pb-10  border-b-2 border-[#E5E7EB20] text-center justify-items-center  text-[#A1A1AA]">
                        <div className="">
                            <h2 className='text-white font-bold mb-4'>CS — Ticket System</h2>
                            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>

                        </div>
                        <div className="">
                            <h2 className='text-white font-bold mt-4 md:mt-0'>Company</h2>
                            <ul className='grid  gap-4 mt-4'>
                                <a href="">
                                    <li>About Us</li>

                                </a>
                                <a href="">
                                    <li>Our Mission</li>

                                </a>
                                <a href="">
                                    <li>Contact Saled</li>

                                </a>

                            </ul>
                        </div>
                        <div className="">
                            <h2 className='text-white font-bold mt-4 md:mt-0'>Services</h2>
                            <ul className='grid  gap-4 mt-4'>
                                <a href="">
                                    <li>Products & Services</li>

                                </a>
                                <a href="">
                                    <li>Customer Stories</li>

                                </a>
                                <a href="">
                                    <li>Download Apps</li>

                                </a>

                            </ul>
                        </div>
                        <div className="">
                            <h2 className='text-white font-bold  mt-4 md:mt-0'>Information</h2>
                            <ul className='grid  gap-4 mt-4'>
                                <a href="">
                                    <li>Privacy Policy</li>

                                </a>
                                <a href="">
                                    <li>Terms & Conditions</li>

                                </a>
                                <a href="">
                                    <li>Join Us</li>

                                </a>

                            </ul>
                        </div>
                        <div className="">
                            <h2 className='text-white font-bold mt-4 md:mt-0'>Social Links</h2>
                            <ul className='grid  gap-4 mt-4'>
                                <a href="">
                                    <li>Privacy Policy</li>
                                </a>
                                <a href="">
                                    <li>Terms & Conditions</li>
                                </a>
                                <a href="">
                                    <li>Join Us</li>
                                </a>

                            </ul>
                        </div>

                    </div>

                    <div className="text-white text-center p-4  ">© 2025 CS — Ticket System. All rights reserved. </div>




                </footer>

            </Container>

        </div>
    );
};

export default Footer;