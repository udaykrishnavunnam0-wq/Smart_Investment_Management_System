import Sidebar from "../components/Sidebar";

function Analytics() {

    return (

        <div className="container-fluid bg-light" style={{ minHeight: "100vh" }}>

            <div className="container py-5">

                <div className="row">

                    <div className="col-lg-3">

                        <Sidebar />

                    </div>

                    <div className="col-lg-9">

                        <div className="card shadow">

                            <div className="card-body">

                                <h2>📊 Analytics</h2>

                                <hr />

                                <p>

                                    Charts will appear here.

                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Analytics;