import ProjectsCard from './ProjectsCard'
import { projects } from '../data'
import SectionTitle from './SectionTitle'

const Projects = () => {
  return (
	<section className='align-element py-20' id='projects'>
		<SectionTitle text='web creations'/>
		<div className='grid
		py-16
		gap-8
		lg:grid-cols-2
		xl:grid-cols-3'>
			{projects.map((project)=>{
				return(
					<ProjectsCard key={project.id}{...project}/>
				);
			})}
		</div>
	</section>
  );
}

export default Projects
