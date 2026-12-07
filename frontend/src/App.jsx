
import { useState } from 'react'

import Navbar from './components/Navbar'
import Home from './components/Home'
import Resume from './components/Resume'
import Achievements from './components/Achievements'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CertificateViewer from './components/CertificateViewer'

function App() {
  const [selectedCertificate, setSelectedCertificate] = useState(null)

  const openCertificate = (image) => {
  console.log('App received certificate:', image)
  setSelectedCertificate(image)
  alert('Certificate viewer triggered!')
}

  const closeCertificate = () => {
    setSelectedCertificate(null)
  }

  return (
    <>
      <Navbar />

      <main>
        <Home />
        <Resume />

        <Achievements
          openCertificate={openCertificate}
        />

        <Projects />
        <Contact />
      </main>

      <Footer />

      <CertificateViewer
        image={selectedCertificate}
        onClose={closeCertificate}
      />
    </>
  )
}

export default App
