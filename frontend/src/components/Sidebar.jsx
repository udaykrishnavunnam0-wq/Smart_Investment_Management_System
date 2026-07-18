import { Link, useNavigate } from "react-router-dom";

function Sidebar() {

    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div className="card shadow h-100">
            <div className="card-body">

                <h2 className="text-primary mb-4">
                    📈 Smart Invest
                </h2>

                <div className="list-group">

                    <Link
                        to="/dashboard"
                        className="list-group-item list-group-item-action"
                    >
                        🏠 Dashboard
                    </Link>

                    <Link
                        to="/portfolio"
                        className="list-group-item list-group-item-action"
                    >
                        💼 Portfolio
                    </Link>

                    <Link
                        to="/dashboard"
                        className="list-group-item list-group-item-action"
                    >
                        🤖 AI Advisor
                    </Link>

                    <Link
                        to="/analytics"
                        className="list-group-item list-group-item-action"
                    >
                        📊 Analytics
                    </Link>

                </div>

                <button
                    className="btn btn-danger w-100 mt-4"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>
        </div>
    );
}

export default Sidebar;