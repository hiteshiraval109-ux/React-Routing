import React from 'react'

const Home = () => {
    return (
        <div className="container-fluid mt-4">
            <header className="text-center d-flex align-item justify-content-center"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG1lZXRpbmd8ZW58MHx8MHx8fDA%3D')",
                    height: "80vh",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                    color: "white",

                }}>

                <div style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundcolor: "rgba(0,0,0,0.7)"
                }}>
                </div>

                <div className="container postition-relative"
                    style={{ zIndex: 2, color: "white" }}>
                    <div className="row py-lg-5">
                        <div className="col-lg-8 col-md-10 mx-auto">
                            <h1>Manage project with Ease -ProManage</h1>
                            <p className="lead mb-4">
                                Manage Projects, Track Progress & Distribute Tasks for Effective Teamwork. Explore Pay "Per User"
                                Pricing Options, So You'll Never Pay For More Than You Need.
                            </p>
                            <a href="" className="btn btn-success me-2">
                                Get Strated
                            </a>
                            <a href="" className="btn btn-outline-success">
                                Learn More
                            </a>
                        </div>
                    </div>
                </div>
            </header>

            {/* Section 2*/}
            <section className="py-5">
                <h2 className="mb-4 text-center">Why choose Us?</h2>
                <div className="row">
                    <div className="col-md-4 mb-3">
                        <div className="card h-100">
                            <div className="card-body text-center">
                                <h5 className="card-title">Quality</h5>
                                <p className="card-text">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Error ea dolorum explicabo iusto iure quaerat nisi amet sint tempora nemo maxime sapiente, quod optio eaque, autem esse tenetur, ullam minima.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4 mb-3">
                        <div className="card h-100">
                            <div className="card-body text-center">
                                <h5 className="card-title">Reliability</h5>
                                <p className="card-text">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Error ea dolorum explicabo iusto iure quaerat nisi amet sint tempora nemo maxime sapiente, quod optio eaque, autem esse tenetur, ullam minima.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4 mb-3">
                        <div className="card h-100">
                            <div className="card-body text-center">
                                <h5 className="card-title">Support</h5>
                                <p className="card-text">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Error ea dolorum explicabo iusto iure quaerat nisi amet sint tempora nemo maxime sapiente, quod optio eaque, autem esse tenetur, ullam minima.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* section 3 */}

            <section className="text-center py-5 bg-success text-white rouded">
                <h3>Get Started Today !</h3>
                <p className="mb-4">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Optio accusantium, eligendi quaerat delectus magnam voluptates deleniti saepe adipisci itaque at natus tempore placeat modi harum cumque, reiciendis, quibusdam doloribus perferendis?</p>
                <a href="/register" className="btn btn-light btn-lg">Regiter Now</a>
            </section>
        </div>
    )
}

export default Home