
import { Suspense, useState } from 'react'
import './App.css'
import HeroBanner from './components/HeroBanner'
import IssuesManagement from './components/IssuesManagement'
import Navbar from './components/Navbar'
import { toast } from 'react-toastify'
import Footer from './components/Footer'



const fetchTickets = async () => {
  const url = 'CustomerTickets.json'
  const res = await fetch(url)
  return res.json()
}


const ticketsPromise = fetchTickets()
function App() {
  const [inProgress, setProgress] = useState([])
  const [resolve, setResolve] = useState([])



  return (
    < >

      < Navbar />
      <HeroBanner
        resolve={resolve}
        inProgress={inProgress} />
      <Suspense fallback={<h2 className=' text-2xl text-center'>Loading.....</h2>}>
        <IssuesManagement
          inProgress={inProgress}
          setProgress={setProgress}
          resolve={resolve}
          setResolve={setResolve}
          ticketsPromise={ticketsPromise} />
      </Suspense>

      <Footer />



    </ >
  )
}

export default App
