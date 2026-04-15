import Service from '@/components/Service/Service'
import './MyServices.css'

export default function MyServices() {
  return (
    <section id="expertise" className="myservices">
      <div className="myservices__container">
        <h2 className="myservices__heading">
          <span className="myservices__headingMuted">My</span>{' '}
          <span className="myservices__headingPrimary">Services</span>
        </h2>

        <div className="myservices__grid">
          <Service
            variant="grid"
            title={'Presentation\nWebsite'}
            description="A clean, fast and mobile-friendly website to showcase your business or personal brand. Perfect if you need an online presence without complex functionality."
            price="800 lei"
            tag="fixed"
          />
          <Service
            variant="chevrons"
            title={'Dynamic\nWebsite'}
            description="A step up from a simple presentation site — includes features like contact forms, booking systems, or live data from external services. Simple but powerful."
            price="from 1300 lei"
            tag="custom"
          />
        </div>

        <div className="myservices__quote glass-card">
          <blockquote className="myservices__quoteText">
            "Good code solves real problems, not just technical ones."
          </blockquote>
        </div>
      </div>
    </section>
  )
}
