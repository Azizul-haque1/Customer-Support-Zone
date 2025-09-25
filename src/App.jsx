
import { Suspense, useState } from 'react'
import './App.css'
import HeroBanner from './components/HeroBanner'
import IssuesManagement from './components/IssuesManagement'
import Navbar from './components/Navbar'


const fetchTickets = async () => {
  const url = 'CustomerTickets.json'
  const res = await fetch(url)
  return res.json()
}


const ticketsPromise = fetchTickets()
function App() {
  const [inProgress, setProgress] = useState([])


  return (
    < >

      < Navbar />
      <HeroBanner inProgress={inProgress} />
      <Suspense fallback={<h2 className=' text-2xl text-center'>Loading.....</h2>}>
        <IssuesManagement
          setProgress={setProgress}
          inProgress={inProgress}
          ticketsPromise={ticketsPromise} />
      </Suspense>

      {/* <Footer></Footer> */}



    </ >
  )
}

export default App
