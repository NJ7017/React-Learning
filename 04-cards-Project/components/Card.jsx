import { Bookmark } from "lucide-react"

const Card = (user) => {
    console.log(user)
  return (
    
    
    <div className="card">

      <div className="top">
        <img  src="{user.details.brandLogo}" alt="" />
        <button>Save <Bookmark size={10} /></button>
      </div>

      <div className="center">
      <h3>{user.details.companyName} <span>{user.details.datePosted}</span></h3>
      <h2>{user.details.post}</h2>
      <div className="tag">
        <h4>{user.details.tag1}</h4>
        <h4>{user.details.tag2}</h4>
      </div>
      </div>

      <div className="bottom">
          <div>
            <h3>${user.details.payPerHour}/hr</h3>
            <p>{user.details.location}</p>
          </div>
          <button>Apply Now</button>
      </div>
    </div>

  )
}

export default Card