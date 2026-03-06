import React from 'react'


const About = () => {
  return (
    <div className="container my-5">
        <div className="row align-items-center">
            <div className="col-md-6 d-flex justify-content-center mb-4 mb-md-0">
                <div className="blod-shape">
                    <img src="https://images.unsplash.com/39/lIZrwvbeRuuzqOoWJUEn_Photoaday_CSD%20%281%20of%201%29-5.jpg?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YnVzaW5lc3MlMjB0ZWFtfGVufDB8fDB8fHww" alt="Team" className="img-fluid"/>
                 </div>
            </div>

            <div className="col-md-6">
                <h2>About Us</h2>
                <h5 className="fw-bold">Who We Are</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                     Quo non mollitia nobis sed ratione temporibus facere,
                      autem doloremque culpa similique saepe, enim adipisci reprehenderit? 
                      Eius ipsam molestias corrupti. Saepe, dolore?
                    </p>
                    <button className="btn btn-outline-success">READ MORE &rarr;</button>
            </div>
        </div>

                <section className="py-5">
                    <div className="container">
                        <h3 className="text-center fw-bold">
                            Mange project with<span className="text-success">ProManages</span>
                        </h3>
                        <p className="text-center text-secondary mb-5">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam saepe architecto mollitia expedita nam libero doloremque itaque ea, explicabo totam beatae autem corrupti eaque assumenda, nostrum temporibus soluta hic enim?
                        </p>
                        <div className="row g-4">
                            <div className="col-md-6">
                                <div className="p-4 rounded-4 shodow bg-dark text-white h-100">
                                    <div className="d-flex justify-content-between">
                                        <h4 className="fw-bold">ProManage Essentials</h4>
                                        <span className="badge bg-success m-5 mt-2">Weekend</span>
                                    </div>
                                    <p className="mt-3 mb-1">10th December,Saturday</p>
                                    <p className='mb-1'>10:00 AM 10 12:00 PM</p>
                                    <p className="mb-4">Online</p>
                                    <button className="btn btn-success px-4 rounded-pill">Enroll Now &rarr;</button>
                                </div>
                            </div>

                            <div className="col-md-6">
                                <div className="p-4 rounded-4 shadow bg-white h-100">
                                    <div className="d-flex justify-content-between">
                                        <h4 className="fw-bold">Advanced project planning</h4>
                                        <span className="badge bg-success m-5 mt-2">Weekend</span>
                                    </div>
                                    <p className="mt-3 mb-1">10th December,Saturday</p>
                                    <p className='mb-1'>10:00 AM 10 12:00 PM</p>
                                    <p className="mb-4">Online</p>
                                    <button className="btn btn-success px-4 rounded-pill">Enroll Now &rarr;</button>
                                </div>
                            </div>
                   
                        <div className="col-md-6">
                                <div className="p-4 rounded-4 shadow bg-white h-100">
                                    <div className="d-flex justify-content-between">
                                        <h4 className="fw-bold">Team collaboration Mastery</h4>
                                        <span className="badge bg-success m-5 mt-2">Weekend</span>
                                    </div>
                                    <p className="mt-3 mb-1">10th December,Saturday</p>
                                    <p className='mb-1'>10:00 AM 10 12:00 PM</p>
                                    <p className="mb-4">Online</p>
                                    <button className="btn btn-success px-4 rounded-pill">Enroll Now &rarr;</button>
                                </div>
                            </div>

                            <div className="col-md-6">
                                <div className="p-4 rounded-4 shadow bg-dark text-white h-100">
                                    <div className="d-flex justify-content-between">
                                        <h4 className="fw-bold">Risk Management & Reporting</h4>
                                        <span className="badge bg-success m-5 mt-2">Weekend</span>
                                    </div>
                                    <p className="mt-3 mb-1">10th December,Saturday</p>
                                    <p className='mb-1'>10:00 AM 10 12:00 PM</p>
                                    <p className="mb-4">Online</p>
                                    <button className="btn btn-success px-4 rounded-pill">Enroll Now &rarr;</button>
                                </div>
                            </div>
                   
                   
                        </div>
                    </div>
                </section>
    </div>
  )
}

export default About