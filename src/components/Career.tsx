import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Research Analyst / Data Engineer</h4>
                <h5>Virtue Byte .Pvt .Ltd</h5>
              </div>
              <h3>2024 - NOW</h3>
            </div>
            <p>
              Translated business requirements into scalable analytics and data engineering solutions.
              Built and maintained batch and streaming data pipelines using Python, SQL, and AWS.
              Improved data reliability and processing efficiency through structured data modelling.
              Automated reporting workflows, increasing operational efficiency by 30%.
              Worked with large-scale datasets to support machine learning and analytics systems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.E. Computer Science (Cyber Security)</h4>
                <h5>Gh Raisoni College of Engineering and Management</h5>
              </div>
              <h3>2021 - 2025</h3>
            </div>
            <p>
              CGPA: 7.38. Relevant Coursework: Data Structures & Algorithms, DBMS, SQL, Computer Networks, Operating Systems, Statistics, Probability.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
