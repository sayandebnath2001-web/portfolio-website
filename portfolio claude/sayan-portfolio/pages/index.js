import Head from 'next/head'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Stats from '../components/Stats'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Head>
        <title>Sayan Debnath — Brand Strategist & Digital Growth Expert</title>
        <meta name="description" content="Brand Strategist at Open Door Realtec. 50+ projects, 100+ sales across Kolkata & Howrah. Expert in Sales Strategy, Marketing, and Web Development." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Sayan Debnath — Brand Strategist" />
        <meta property="og:description" content="Driving Sales. Building Brands. Creating Digital Impact." />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </Head>
      
      <div className="noise">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Stats />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
