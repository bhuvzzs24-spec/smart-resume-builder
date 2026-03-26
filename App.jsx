import React, { useState } from "react";
import html2pdf from "html2pdf.js";
import "./index.css";

export default function App() {
  const [page, setPage] = useState("home");

  const [data, setData] = useState({
    name: "",
    role: "",
    email: "",
    phone: "",
    summary: "",
    skills: "",
    education: "",
    experience: "",
    projects: ""
  });

  const [aiTip, setAiTip] = useState("");

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handlePhone = (e) => {
    let val = e.target.value.replace(/\D/g, "").slice(0, 10);
    setData({ ...data, phone: val });
  };

  const downloadPDF = () => {
    const element = document.getElementById("resume");

    html2pdf().from(element).set({
      margin: 0,
      filename: "resume.pdf",
      html2canvas: { scale: 2 },
      jsPDF: { format: "a4" }
    }).save();
  };

  const aiSuggestion = () => {
    setAiTip("Use strong action verbs, quantify achievements, and keep your resume concise.");
  };

  if (page === "home") {
    return (
      <div className="home">
        <h1>Resume Builder</h1>
        <p>Design world-class resumes effortlessly</p>
        <button onClick={() => setPage("builder")}>Start →</button>
      </div>
    );
  }

  return (
    <div className="container">

      {/* LEFT RESUME */}
      <div id="resume" className="resume">

        {/* SIDEBAR */}
        <div className="sidebar">
          <div className="profile">
            <img src="https://i.pravatar.cc/150" alt="profile" />
            <h2>{data.name || "Your Name"}</h2>
            <p>{data.role || "Your Role"}</p>
          </div>

          <div className="section">
            <h4>Contact</h4>
            <p>{data.email || "email@example.com"}</p>
            <p>+91 {data.phone || "XXXXXXXXXX"}</p>
          </div>

          <div className="section">
            <h4>Skills</h4>
            {data.skills.split(",").map((skill, i) => (
              <div key={i} className="skill">
                <span>{skill}</span>
                <div className="bar"><div className="fill"></div></div>
              </div>
            ))}
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="main">

          <div className="card">
            <h3>Summary</h3>
            <p>{data.summary}</p>
          </div>

          <div className="card">
            <h3>Education</h3>
            <p>{data.education}</p>
          </div>

          <div className="card">
            <h3>Experience</h3>
            {data.experience.split("\n").map((e, i) => (
              <div key={i} className="timeline">{e}</div>
            ))}
          </div>

          <div className="card">
            <h3>Projects</h3>
            <ul>
              {data.projects.split("\n").map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* FORM */}
      <div className="form">
        <h2>Edit Resume</h2>

        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="role" placeholder="Role" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />

        <input placeholder="+91" value={data.phone} onChange={handlePhone} />

        <textarea name="summary" placeholder="Summary" onChange={handleChange} />
        <textarea name="skills" placeholder="Skills (React, JS...)" onChange={handleChange} />
        <textarea name="education" placeholder="Education" onChange={handleChange} />
        <textarea name="experience" placeholder="Experience (new line)" onChange={handleChange} />
        <textarea name="projects" placeholder="Projects" onChange={handleChange} />

        <button onClick={aiSuggestion}>AI Suggestion</button>

        {aiTip && <div className="ai-box">{aiTip}</div>}

        <button onClick={downloadPDF}>Download PDF</button>
      </div>

    </div>
  );
}