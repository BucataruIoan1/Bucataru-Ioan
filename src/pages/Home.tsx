import Navbar from '@/components/Navbar/Navbar'
import HomePage from '@/components/HomePage/HomePage'
import MyServices from '@/components/MyServices/MyServices'
import TechStacks from '@/components/TechStacks/TechStacks'
import MyProjects from '@/components/MyProjects/MyProjects'
import Experiences from '@/components/Experiences/Experiences'
import Collaborations from '@/components/Collaborations/Collaborations'
import Footer from '@/components/Footer/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <HomePage />
        <MyServices />
        <TechStacks />
        <MyProjects />
        <Experiences />
        <Collaborations />
        <Footer />
      </main>
    </>
  )
}
