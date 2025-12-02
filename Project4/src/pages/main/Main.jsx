import React from 'react'
import Header from '../../components/header/Header'
import Banner from './banner/Banner'
import Clients from './clients/Clients'
import Community from './community/Community'
import Pixelgrade from './pixelgrade/Pixelgrade'
import Features from './features/Features'
import Calendar from './calendar/Calendar'
import Updates from './updates/Updates'
import GetDemo from './getDemo/GetDemo'
import Footer from '../../components/footer/Footer'


const Main = () => {
  return (
    <div>
      <Header/>
      <Banner/>
      <Clients/>
      <Community/>
      <Pixelgrade/>
      <Features/>
      <Calendar/>
      <Updates/>
      <GetDemo/>
      <Footer/>

    </div>
  )
}

export default Main
