import React from 'react'
import { Form } from 'react-router-dom'

const Register = () => {
    return (
        <div className="container py-5">
            <div className="row g-5 align-item-start mb-5">
                <div className="col-lg-7">
                    <h2 className="fw-bold text-dark mb-3">
                        Manage project with Ease-("")<span className="text-success">ProManage</span></h2>
                    <p className="text-muted fs-5 mb-4">
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Molestiae laudantium mollitia libero dolor repellendus quam explicabo a, ut velit beatae ipsa commodi, pariatur est atque fugit, sequi voluptatem vel! Quod!
                    </p>
                    <p className="text-muted fs-5 mb-4">
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Molestiae laudantium mollitia libero dolor repellendus quam explicabo a, ut velit beatae ipsa commodi, pariatur est atque fugit, sequi voluptatem vel! Quod!
                    </p>
                    <p className="text-muted fs-5 mb-4">
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Molestiae laudantium mollitia libero dolor repellendus quam explicabo a, ut velit beatae ipsa commodi, pariatur est atque fugit, sequi voluptatem vel! Quod!
                    </p>
                    <p className="text-muted fs-5 mb-4">
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Molestiae laudantium mollitia libero dolor repellendus quam explicabo a, ut velit beatae ipsa commodi, pariatur est atque fugit, sequi voluptatem vel! Quod!
                    </p>
                    <div className="d-flex gap-3 mt-5">
                        <button className="btn btn-outline-success px-4 py-2">Learn More</button>

                        <button className="btn btn-success px-4 py-2">Start Now</button>
                    </div>
                </div>

                <div className="col-lg-5">
                    <div className="p-4 border rounded shadow-sm bg-white">
                        <h4 className="text-center fw-bold mb-4">Register Now</h4>
                        <form>
                            <div className="mb-4">
                                <label className="form-semibold">Full Name</label>
                                <input type="text" className="form-control form-control-lg" />
                            </div>

                            <div className="mb-4">
                                <label className="form-semibold">Email</label>
                                <input type="email" className="form-control form-control-lg" /></div>

                            <div className="mb-4">
                                <label className="form-label fw-semibold">Phone</label>
                                <input type="number" className="form-control form-control-lg" /></div>

                            <div className="mb-4">
                                <label className="form-label fw-semibold">Select plan</label>
                                <select name="" id="" className="form-select form-control-lg">
                                <option>Free Plan</option>
                                <option>Pro Plan</option>
                                <option>Enter plan</option>
                                </select>
                            </div>
                            <button className="btn btn-success w-100 py-2 fs-5">Register Now</button>
                        </form>
                    </div>
                </div>
                <div className="text-center mb-4">
                    <h3>Unclock Your Project Power</h3>
                    <p text-muted fs-6 mb-4>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed laudantium expedita accusamus repellendus ratione reiciendis odit, neque architecto adipisci commodi voluptatibus dicta magnam, veniam fugit officiis ut, dolores doloremque doloribus?
                    </p>
                </div>
                 <div className="row g-4">
                    <div className="col-md-3">
                        <div className="card h-100 shadow-sm p-2">
                            <img src="https://media.istockphoto.com/id/872019580/photo/men-viewing-a-large-screen-of-information.webp?a=1&b=1&s=612x612&w=0&k=20&c=qaMY6djQn2MB8icYLIq1Vsizv5vTmgTiudJFRGyw0L0=" alt="" className="card-img-top" />
                            <div className="card-body">
                                <h6 className="fw-bold mb-1">Smart Planing</h6>
                                <p className="text-muted small mb-0">
                                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptates eligendi quibusdam nihil maiores aperiam qui molestias necessitatibus culpa quaerat eaque laboriosam cupiditate expedita, quia magnam natus provident repudiandae non. Illum!
                                </p>
                            </div>
                         </div>
                    </div>

                    <div className="col-md-3">
                        <div className="card h-100 shadow-sm p-2">
                            <img src="https://images.unsplash.com/photo-1623303647440-967d26b95b47?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y3JlYXRpdmUlMjBib2FyZHN8ZW58MHx8MHx8fDA%3D" alt="" className="card-img-top" />
                            <div className="card-body">
                                <h6 className="fw-bold mb-1">creative borde</h6>
                                <p className="text-muted small mb-0">
                                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptates eligendi quibusdam nihil maiores aperiam qui molestias necessitatibus culpa quaerat eaque laboriosam cupiditate expedita, quia magnam natus provident repudiandae non. Illum!
                                </p>
                            </div>
                         </div>
                    </div>

                     <div className="col-md-3">
                        <div className="card h-100 shadow-sm p-2">
                            <img src="https://plus.unsplash.com/premium_photo-1661769800950-a36da6a69d44?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGNvbGxhYm9yYXRpb258ZW58MHx8MHx8fDA%3D" alt="" className="card-img-top" />
                            <div className="card-body">
                                <h6 className="fw-bold mb-1">Collaboration</h6>
                                <p className="text-muted small mb-0">
                                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptates eligendi quibusdam nihil maiores aperiam qui molestias necessitatibus culpa quaerat eaque laboriosam cupiditate expedita, quia magnam natus provident repudiandae non. Illum!
                                </p>
                            </div>
                         </div>
                    </div>
              
                    <div className="col-md-3">
                        <div className="card h-100 shadow-sm p-2">
                            <img src="https://plus.unsplash.com/premium_photo-1726666269043-fb16e54646d0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YWklMjBzdXBwb3J0fGVufDB8fDB8fHww" alt="" className="card-img-top" />
                            <div className="card-body">
                                <h6 className="fw-bold mb-1">AI Support</h6>
                                <p className="text-muted small mb-0">
                                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptates eligendi quibusdam nihil maiores aperiam qui molestias necessitatibus culpa quaerat eaque laboriosam cupiditate expedita, quia magnam natus provident repudiandae non. Illum!
                                </p>
                            </div>
                         </div>
                    </div>
              
              
                 </div>
            </div>
        </div>
    )
}

export default Register