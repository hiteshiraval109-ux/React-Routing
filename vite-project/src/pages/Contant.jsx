import React from 'react'

const Contant = () => {
    return (
        <div className="contant-wrapper d-flex align-item-center justify-content-center text-white text-center">
            <div className="overlay"></div>
                <div className="content position-relative">
                    <h1 className="fw-bold mb-2">Contact Us</h1>
                    <div className="bg-white rounded-pill shadow mx-auto d-flew align-item-center p-2 gap-2 form-box">

                        <input type="text"
                            className="form-control rounded-pill border-0"
                            placeholder="Enter Your Name" />

                        <input type="text"
                            className="form-control rounded-pill border-0"
                            placeholder="Enter Your Email Address" />

                        <button className="btn bg-success text-white rounded-pill fw-bold px-4">SUBMIT</button>

                    </div>

                    <div className="container mt-5">
                        <div className="row gy-4 justify-content-center">
                            <div className="col-md-4 d-flex justify-center-center">
                                <div className="p-4 text-white rounded-4 bg-success text-start" style={{ width: "260px" }}>
                                    <h5 className="fw-bold mb-3">Call Us📞</h5>
                                    <p className="mb-1">1 (234) 567-891</p>
                                    <p className="mb-1">1 (234) 678-891</p>

                                </div>
                            </div>

                             <div className="col-md-4 d-flex justify-center-center">
                                <div className="p-4 text-white rounded-4 bg-success text-start" style={{ width: "260px" }}>
                                    <h5 className="fw-bold mb-3">LOCATION📍</h5>
                                    <p className="mb-1">saral girl pg ,212 lalitkunj </p>
                                    <p className="mb-1">123 Rock Streat,21 Avenues.</p>

                                </div>
                            </div>

                             <div className="col-md-4 d-flex justify-center-center">
                                <div className="p-4 text-white rounded-4 bg-success text-start" style={{ width: "260px" }}>
                                    <h5 className="fw-bold mb-3">⏰HOURS</h5>
                                    <p className="mb-1">Mon-Fri: 11AM - 6PM</p>
                                    <p className="mb-1">Sat-Sun: Holiday </p>

                                </div>
                            </div>
                      
                      
                        </div>
                    </div>
                </div>
        </div>
    )
}

export default Contant