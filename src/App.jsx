import Header from './components/Header'
import Hero from './components/Hero'
import Stats from './components/Stats'
import ActivityHighlight from './components/ActivityHighlight'
import Program from './components/Program'
import Registration from './components/Registration'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <ActivityHighlight />
        <Program />
        <Registration />
      </main>
      <Footer />
    </>
  )
}