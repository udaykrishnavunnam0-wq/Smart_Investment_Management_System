import { useState } from "react";
import axios from "axios";

function Dashboard() {

    const [data, setData] = useState({
        monthlyIncome: "",
        riskLevel: "LOW"
    });

    const [result, setResult] = useState("");

    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        });
    };

    const getRecommendation = async () => {

        try {

            const response = await axios.post(
                "http://localhost:8080/api/investment/recommend",
                data
            );

            setResult(response.data.recommendation);

        } catch (error) {
            alert("Unable to get recommendation");
        }

    };

    return (

<div
className="container-fluid"
style={{
minHeight:"100vh",
background:"linear-gradient(135deg,#1e3c72,#2a5298)"
}}
>

<div className="container py-5">

<div className="row">

<div className="col-lg-3">

<div className="card shadow">

<div className="card-body">

<h3 className="text-primary">

<i className="bi bi-graph-up-arrow"></i>

 Smart Invest

</h3>

<hr/>

<p><i className="bi bi-house"></i> Dashboard</p>

<p><i className="bi bi-wallet2"></i> Portfolio</p>

<p><i className="bi bi-pie-chart"></i> Analytics</p>

<p><i className="bi bi-stars"></i> AI Advisor</p>

<button className="btn btn-danger w-100">

Logout

</button>

</div>

</div>

</div>

<div className="col-lg-9">

<div className="row">

<div className="col-md-4">

<div className="card shadow text-center">

<div className="card-body">

<h6>Portfolio Value</h6>

<h2 className="text-success">

₹0

</h2>

</div>

</div>

</div>

<div className="col-md-4">

<div className="card shadow text-center">

<div className="card-body">

<h6>Risk Level</h6>

<h2 className="text-warning">

{data.riskLevel}

</h2>

</div>

</div>

</div>

<div className="col-md-4">

<div className="card shadow text-center">

<div className="card-body">

<h6>Monthly Income</h6>

<h2 className="text-primary">

₹{data.monthlyIncome || 0}

</h2>

</div>

</div>

</div>

</div>

<div className="card shadow mt-4">

<div className="card-body">

<h2>

🤖 AI Investment Advisor

</h2>

<div className="row mt-4">

<div className="col-md-6">

<label>

Monthly Income

</label>

<input
type="number"
name="monthlyIncome"
className="form-control"
placeholder="Enter Monthly Income"
value={data.monthlyIncome}
onChange={handleChange}
/>

</div>

<div className="col-md-6">

<label>

Risk Level

</label>

<select
name="riskLevel"
className="form-control"
value={data.riskLevel}
onChange={handleChange}
>

<option value="LOW">

LOW

</option>

<option value="MEDIUM">

MEDIUM

</option>

<option value="HIGH">

HIGH

</option>

</select>

</div>

</div>

<button
className="btn btn-primary mt-4"
onClick={getRecommendation}
>

Generate Recommendation

</button>

{result && (

<div
className="alert alert-success mt-4"
>

<h4>

Recommended Portfolio

</h4>

<pre
style={{
fontSize:"18px",
background:"transparent",
border:"none"
}}
>

{result}

</pre>

</div>

)}

</div>

</div>

</div>

</div>

</div>

</div>

);

}

export default Dashboard;