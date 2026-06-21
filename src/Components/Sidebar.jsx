export default function Sidebar({setFilters}) {
  function handleChange(e){
    const {name,value} = e.target
    console.log(name +" "+ value)
      setFilters(prev => ({
      ...prev,
      [name]: value
    }));

    
  }
  return (
   <aside className="sidebar">
        <div className="logo">
          <h2>Smart Hire</h2>
        </div>

        <div className="filter-section">
          <h3>Filters</h3>

    <div className="filter-group">
    <label>Position</label>
      <select onChange={handleChange} name="position">
        <option value="all">All Positions</option>
        <option value="frontend developer">Frontend Developer</option>
        <option value="backend developer">Backend Developer</option>
        <option value="fullstack developer">Full Stack Developer</option>
        <option value="cybersecurity-analyst">Cybersecurity Analyst</option>
        <option value="ai engineer">AI / ML Engineer</option>
      </select>
    </div>

<div className="filter-group">
  <label>Experience (Years)</label>

  <select onChange={handleChange} name="experience">
    <option value="all">All</option>
  <option value="0">0</option>
  <option value="1">1</option>
  <option value="2">2</option>
  <option value="3">3</option>
  <option value="4">4</option>
  <option value="5">5</option>
  <option value="7">7</option>
  <option value="7">8</option>
  <option value="7">9</option>
  <option value="10">10</option>
  </select>
</div>

          <div className="filter-group">
            <label>Location</label>
            <select onChange={handleChange} name="location">
                  <option value="all">All Locations</option>
                  <option value="riyadh">Riyadh</option>
                  <option value="jeddah">Jeddah</option>
                  <option value="dammam">Dammam</option>
                  <option value="makkah">Makkah</option>
                  <option value="madinah">Madinah</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Status</label>
            <select onChange={handleChange} name="status">
                <option value="all">All</option>
                <option value="Pending">Pending</option>
                <option value="Accepted">Accepted</option>
                <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>
        
      </aside>

  )
}

