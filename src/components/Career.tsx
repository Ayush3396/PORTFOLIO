import "./styles/Career.css";

const timelineData = [
  {
    role: "Summer Training — DSA with Java",
    institution: "Cipher Schools",
    period: "2025",
    description: "Completed a 70-hour intensive training program at Cipher Schools focused on Data Structures & Algorithms using Java, covering arrays, linked lists, trees, graphs, sorting, and problem-solving techniques."
  },
  {
    role: "B.Tech — Computer Science Engineering",
    institution: "Lovely Professional University",
    period: "Aug 2023 – Present",
    description: "Pursuing B.Tech in Computer Science Engineering (2023–Present) with a CGPA of 6.7. Building hands-on expertise in full stack development, backend systems, and DSA while solving 100+ problems on LeetCode, GFG, and HackerRank."
  },
  {
    role: "Intermediate",
    institution: "Rashtriya Military School Ajmer",
    period: "Apr 2021 – Mar 2022",
    description: "Completed Intermediate with 70%"
  },
  {
    role: "Matriculation",
    institution: "Rashtriya Military School Ajmer",
    period: "Apr 2019 – Mar 2020",
    description: "Completed Matriculation with 84%"
  }
];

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
          {timelineData.map((item, index) => (
            <div className="career-info-box" key={index}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{item.role}</h4>
                  <h5>{item.institution}</h5>
                </div>
                <h3>{item.period === "NOW" ? "NOW" : item.period}</h3>
              </div>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
