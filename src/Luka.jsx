import { useState } from 'react'
import Links from './Links.jsx'
import Principal from './principal.jsx'


function Luka() {


  return (

    <div>

      <nav class="navegacao">
        
        <h1 id='mundo'>Mundo de <span>luka</span> </h1>
        {Links()}
      </nav>

      <main id='casa'>
       {Principal()}
      </main>
      <main id='sobre'>
        {Principal()}
      </main>
      <main id='home'> 
        {Principal()}
      </main>
    </div>


  )
}

export default Luka
