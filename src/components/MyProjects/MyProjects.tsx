import Project from '@/components/Project/Project'
import eleganceImg from '@/assets/images/Elegance.png'
import explorationOfMarsImg from '@/assets/images/exploration-of-mars.png'
import floriDeProducatorImg from '@/assets/images/flori-de-producator.png'
import scoalaDomnitaImg from '@/assets/images/scoala-domnita.png'
import taskManagerImg from '@/assets/images/task-manager.png'
import './MyProjects.css'

type ProjectData = {
  title: string
  description: string
  href: string
  imageSrc?: string
  imageAlt?: string
  imageMode?: 'cover' | 'contain'
  status?: string
  tags?: string[]
}

const projects: ProjectData[] = [
  {
    title: 'Flori de Producator',
    description: 'A floral e-commerce platform with a clean and modern design.',
    href: 'https://flori-de-producator.netlify.app/',
    imageSrc: floriDeProducatorImg,
    imageAlt: 'Flori de Producator preview',
    tags: ['React', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    title: 'Elegance',
    description: 'A sleek and elegant web application with a refined design.',
    href: 'https://elegance-elite.netlify.app/',
    imageSrc: eleganceImg,
    imageAlt: 'Elegance preview',
    tags: ['React', 'TypeScript', 'HTML', 'CSS', 'Supabase'],
  },
  {
    title: 'Scoala Domnita',
    description: 'A modern website project with a strong focus on structure and UX.',
    href: 'https://scoala-domnita.netlify.app/',
    imageSrc: scoalaDomnitaImg,
    imageAlt: 'Scoala Domnita preview',
    tags: ['React', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    title: 'Exploration of Mars',
    description: 'A space-themed web project exploring interactive UI sections.',
    href: 'https://exploration-of-mars.netlify.app/',
    imageSrc: explorationOfMarsImg,
    imageAlt: 'Exploration of Mars preview',
    tags: ['Angular', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    title: 'Task Board Web',
    description: 'A task board app focused on fast workflows and clean UI.',
    href: 'https://task-board-web.netlify.app/',
    imageSrc: taskManagerImg,
    imageAlt: 'Task Board Web preview',
    imageMode: 'contain',
    tags: ['React', 'TypeScript', 'HTML', 'CSS'],
  },
]

export default function MyProjects() {
  return (
    <section id="work" className="myprojects" aria-label="My Projects">
      <div className="myprojects__container">
        <h2 className="myprojects__heading">
          <span className="myprojects__headingMuted">My</span>{' '}
          <span className="myprojects__headingPrimary">Projects</span>
        </h2>

        <div className="myprojects__grid">
          {projects.map((project) => (
            <Project key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}
