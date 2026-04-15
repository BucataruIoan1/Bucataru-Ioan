import Experience from '@/components/Experience/Experience'
import './Experiences.css'

const experiences = [
  {
    role: 'Full Stack Software Developer',
    company: 'Status32',
    period: 'Dec 2024 – Prezent',
    location: 'Iași',
    description:
      'Contribuții la proiecte la scară largă (CFR Marfă, Iulius Group, CNPB, CNAIR) folosind ASP.NET Core, React și SQL Server. Am dezvoltat interfețe de gestionare a peste 40,000 facturi și am optimizat performanța modulelor.',
    skills: ['ASP.NET Core', 'React', 'C#', 'SQL Server'],
  },
  {
    role: 'Junior Software Engineer',
    company: 'Ness Digital Engineering',
    period: 'Dec 2023 – Mai 2024',
    location: 'Iași',
    description:
      'Am condus dezvoltarea unei aplicații de onboarding pentru angajați, cu focus pe design responsive și componente reutilizabile.',
    skills: ['TypeScript', 'React', 'REST APIs'],
  },
  {
    role: 'Intern Front-End Developer',
    company: 'Ness Digital Engineering',
    period: 'Oct 2023 – Dec 2023',
    location: 'Iași',
    description:
      'Internship axat pe dezvoltare front-end cu React și TypeScript.',
    skills: ['React', 'TypeScript'],
  },
  {
    role: 'Intern Front-End Developer',
    company: 'Yonder',
    period: 'Iun 2022 – Aug 2022',
    location: 'Iași',
    description:
      'Experiență practică în dezvoltare web și colaborare în echipă.',
    skills: ['JavaScript', 'HTML5', 'CSS3'],
  },
  {
    role: 'Full Stack Developer Trainee',
    company: 'Fortech',
    period: 'Apr 2022 – Iun 2022',
    location: 'Iași',
    description:
      'Program intensiv de formare în dezvoltare full-stack.',
    skills: ['Java', 'Spring Boot', 'Angular'],
  },
]

export default function Experiences() {
  return (
    <section id="experience" className="experiences">
      <div className="experiences__container">
        <h2 className="experiences__heading">
          <span className="experiences__headingMuted">Experiența</span>{' '}
          <span className="experiences__headingPrimary">Profesională</span>
        </h2>

        <div className="experiences__list">
          {experiences.map((exp) => (
            <Experience key={`${exp.company}-${exp.period}`} {...exp} />
          ))}
        </div>
      </div>
    </section>
  )
}
