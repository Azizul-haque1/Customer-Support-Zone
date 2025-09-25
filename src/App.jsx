
import { Suspense } from 'react'
import './App.css'
import HeroBanner from './components/HeroBanner'
import IssuesManagement from './components/IssuesManagement'
import Navbar from './components/Navbar'

const fetchTickets = async () => {
  const url = 'CustomerTickets.json'
  const res = await fetch(url)
  return res.json()
}

function App() {
  const ticketsPromise = fetchTickets()

  return (
    < >

      < Navbar />
      <HeroBanner />
      <Suspense>
        <IssuesManagement ticketsPromise={ticketsPromise} />
      </Suspense>

      {/* <Footer></Footer> */}



    </ >
  )
}

export default App
