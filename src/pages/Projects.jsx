import Card from '../Components/Card'
import Project from '../data/Project'
import { FaArrowRightLong } from "react-icons/fa6";

const Projects = () => {
  return (
    <div>
      <h2>Projects</h2>
      <div className='app-container'>
          {Project.map((item, i) => {
             return <Card
             image={item.image}
             title={item.title}
             describe={item.describe}
             react={item.react}
             css={item.css}
             />
          })}
      </div>  
      <p className='view'>View full private projects archive 
        <FaArrowRightLong className='arrow' />
      </p>
    </div>
  )
}

export default Projects
