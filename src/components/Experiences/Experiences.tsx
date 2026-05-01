import Experience from '@/components/Experience/Experience'
import './Experiences.css'

const experiences = [
  {
    role: 'Full Stack Software Developer',
    company: 'Status32',
    period: 'Dec 2024 – Present',
    location: 'Iași',
    description:
      'Contributed to large-scale projects (CFR Marfă, Iulius Group, CNPB, CNAIR) using ASP.NET Core, React, and SQL Server. Developed management interfaces for over 40,000 invoices and optimized module performance.',
    skills: ['ASP.NET Core', 'React', 'C#', 'SQL Server'],
  },
  {
    role: 'Junior Software Engineer',
    company: 'Ness Digital Engineering',
    period: 'Dec 2023 – May 2024',
    location: 'Iași',
    description:
      'Led development of an employee onboarding application, focusing on responsive design and reusable components.',
    skills: ['TypeScript', 'React', 'REST APIs'],
  },
  {
    role: 'Intern Front-End Developer',
    company: 'Ness Digital Engineering',
    period: 'Oct 2023 – Dec 2023',
    location: 'Iași',
    description:
      'Internship focused on front-end development with React and TypeScript.',
    skills: ['React', 'TypeScript'],
  },
  {
    role: 'Intern Front-End Developer',
    company: 'Yonder',
    period: 'Jun 2022 – Aug 2022',
    location: 'Iași',
    description:
      'Hands-on experience in web development and team collaboration.',
    skills: ['JavaScript', 'HTML5', 'CSS3'],
  },
  {
    role: 'Full Stack Developer Trainee',
    company: 'Fortech',
    period: 'Apr 2022 – Jun 2022',
    location: 'Iași',
    description:
      'Intensive training program in full-stack development.',
    skills: ['Java', 'Spring Boot', 'Angular'],
  },
]

export default function Experiences() {
  return (
    <section id="experience" className="experiences">
      <div className="experiences__container">
        <h2 className="experiences__heading">
          <span className="experiences__headingMuted">Professional</span>{' '}
          <span className="experiences__headingPrimary">Experience</span>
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
