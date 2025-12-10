import heroImg from '../assets/hero.svg'
import { projects } from '../data'
import { FaGithubSquare, FaLinkedin, FaTwitterSquare } from 'react-icons/fa'

const Hero = () => {
	const {github, linkedin} = projects[0];
  return (
    <div className="bg-emerald-100 py-24">
      <div
        className="align-element
					grid
					items-center
					gap-8
					md:grid-cols-2"
      >
        <article>
          <h1
            className="text-7xl
						font-bold
						tracking-wider">
            I'm Oleg
          </h1>
          <p
            className="mt-4
					text-3xl
					text-slate-700
					capitalize
					tracking-wide">
            Front-End Developer
          </p>
          <p
            className="mt-2
						text-lg
						text-slate-700
						capitalize
						tracking-wide">
            turning ideas into interactive reality
          </p>
          <div
            className="flex
			gap-x-4
			mt-4"
          >
            <a href={github}>
              <FaGithubSquare
                className=" h-8 w-8
					text-slate-500
					hover:text-black
					duration-300"
              />
            </a>
            <a href={linkedin}>
              <FaLinkedin
                className=" h-8 w-8
					text-slate-500
					hover:text-black
					duration-300"
              />
            </a>
          </div>
        </article>
        <article className="hidden md:block">
          <img src={heroImg} className="h-80 lg:h-96" />
        </article>
      </div>
    </div>
  )
}

export default Hero
