// import candidates from "../data/candidates.js"
function CandidateCard({ searchWord ,filters,setSelectedCandidate,candidates }) {
    const { position, experience, location, status } = filters;
    const filtered = candidates.filter((c) => {

  const search = searchWord.toLowerCase().trim();

  const matchSearch =
    c.name.toLowerCase().includes(search) ||
    c.email.toLowerCase().includes(search) ||
    c.skills.some(skill =>
      skill.toLowerCase().includes(search)
    );

  const matchPosition =
    position === "all" || c.appliedPosition.toLowerCase().includes(position);

  const matchLocation =
    location === "all" || c.location.toLowerCase().includes(location);

  const matchStatus =
    status === "all" || c.status === status;

  const matchExperience =
    experience === "all" || Number(c.experience) == Number(experience);

  return (
    matchSearch &&
    matchPosition &&
    matchLocation &&
    matchStatus &&
    matchExperience
  );
});


return (
  <div className="candidate-grid">

    {filtered.map((person) => (

      <div
        className="candidate-card"
        key={person.id}
        onClick={() => {
          if (person.status.toLowerCase() === "pending") {
            console.log(person);
            setSelectedCandidate(person);
          }
        }}
      >

        <div className="card-header">

          <div className="avatar">
            {person.name.charAt(0)}
          </div>

          <div>
            <h3>{person.name}</h3>
            <p>{person.appliedPosition}</p>
          </div>

          <span className={`status ${person.status.toLowerCase()}`}>
            {person.status}
          </span>

        </div>

        <div className="card-info">
          <p>📧 {person.email}</p>
          <p>📍 {person.location}</p>
          <p>🎓 {person.university}</p>
          <p>💼 {person.experience} Years</p>
        </div>

        <div className="skills">
          {person.skills.map((skill, index) => (
            <span key={index}>{skill}</span>
          ))}
        </div>

        <div className="card-footer">
          <button
            onClick={(e) => {
              e.stopPropagation(); 
              window.open(
                "https://drive.google.com/file/d/1ImmlQWlxFfg8tnE7iZM8dMSYQGCYm3p2/view?usp=sharing",
                "_blank"
              );
            }}
          >
            View Application
          </button>
        </div>

      </div>

    ))}
    

  </div>
  
);

}
export default CandidateCard
