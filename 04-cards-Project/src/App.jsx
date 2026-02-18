import Card from "../components/Card.jsx"
import User from "../components/User.jsx"


const App = ()=>{
const jobOpenings = [
  {
    brandLogo: "https://www.gstatic.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png",
    datePosted: "2 days ago",
    post: "Senior Software Engineer, Cloud",
    tag1: "Full-time",
    tag2: "Senior level",
    payPerHour: 125,
    location: "Mountain View, CA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Meta_Platforms_Inc._logo.svg/640px-Meta_Platforms_Inc._logo.svg.png",
    datePosted: "1 week ago",
    post: "Product Designer",
    tag1: "Full-time",
    tag2: "Mid-Senior level",
    payPerHour: 110,
    location: "Menlo Park, CA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/414px-Apple_logo_black.svg.png",
    datePosted: "3 days ago",
    post: "iOS Developer (Special Projects)",
    tag1: "Full-time",
    tag2: "Junior level",
    payPerHour: 85,
    location: "Cupertino, CA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/600px-Amazon_logo.svg.png",
    datePosted: "5 days ago",
    post: "AWS Solutions Architect",
    tag1: "Full-time",
    tag2: "Senior level",
    payPerHour: 115,
    location: "Seattle, WA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/640px-Netflix_2015_logo.svg.png",
    datePosted: "2 weeks ago",
    post: "Data Scientist, Content Engineering",
    tag1: "Full-time",
    tag2: "Senior level",
    payPerHour: 140,
    location: "Los Gatos, CA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Microsoft_logo_%282012%29.svg/512px-Microsoft_logo_%282012%29.svg.png",
    datePosted: "1 day ago",
    post: "Azure Security Engineer",
    tag1: "Full-time",
    tag2: "Mid level",
    payPerHour: 95,
    location: "Redmond, WA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Nvidia_logo.svg/640px-Nvidia_logo.svg.png",
    datePosted: "4 days ago",
    post: "Deep Learning Research Intern",
    tag1: "Part-time",
    tag2: "Junior level",
    payPerHour: 65,
    location: "Santa Clara, CA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Tesla_Motors.svg/452px-Tesla_Motors.svg.png",
    datePosted: "6 days ago",
    post: "Autopilot Software Engineer",
    tag1: "Full-time",
    tag2: "Senior level",
    payPerHour: 120,
    location: "Palo Alto, CA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Uber_logo_2018.svg/512px-Uber_logo_2018.svg.png",
    datePosted: "10 days ago",
    post: "Backend Engineer, Marketplace",
    tag1: "Full-time",
    tag2: "Mid level",
    payPerHour: 105,
    location: "San Francisco, CA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Adobe_Corporate_Logo.svg/640px-Adobe_Corporate_Logo.svg.png",
    datePosted: "3 weeks ago",
    post: "Machine Learning Engineer",
    tag1: "Full-time",
    tag2: "Senior level",
    payPerHour: 130,
    location: "San Jose, CA"
  }
];





return (
  <div className="parent">

    {jobOpenings.map(function(elem,idx){
      console.log(idx)

      return <div key={idx}>
        <Card details={elem} key={idx} />
              </div>
      })}

    </div>
)

}

export default App