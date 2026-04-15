import TechStack from '@/components/TechStack/TechStack'
import './TechStacks.css'

type Tech = {
  name: string
  logo: string
}

const frontendTech: Tech[] = [
  {
    name: 'React',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    name: 'Angular',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg',
  },
  {
    name: 'TypeScript',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  },
  {
    name: 'JavaScript',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  },
  {
    name: 'HTML5',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  },
  {
    name: 'CSS3',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  }
]

const backendTech: Tech[] = [
  {
    name: 'C# .NET',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg',
  },
  {
    name: 'SQL Server',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg',
  },
  {
    name: 'Microsoft Azure',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg',
  },
  {
    name: 'Supabase',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg',
  },
]

export default function TechStacks() {
  return (
    <section id="stack" className="techstacks" aria-label="Tech Stack">
      <div className="techstacks__container">
        <h2 className="techstacks__heading">
          <span className="techstacks__headingMuted">Tech</span>{' '}
          <span className="techstacks__headingPrimary">Stack</span>
        </h2>

        <div className="techstacks__block">
          <div className="techstacks__label">FRONTEND</div>
          <div className="techstacks__grid">
            {frontendTech.map((tech) => (
              <TechStack
                key={tech.name}
                label={tech.name}
                icon={<img src={tech.logo} alt={tech.name} loading="lazy" />}
              />
            ))}
          </div>
        </div>

        <div className="techstacks__block">
          <div className="techstacks__label">BACKEND</div>
          <div className="techstacks__grid techstacks__grid--backend">
            {backendTech.map((tech) => (
              <TechStack
                key={tech.name}
                label={tech.name}
                icon={<img src={tech.logo} alt={tech.name} loading="lazy" />}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
