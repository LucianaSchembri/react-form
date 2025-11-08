import { useState } from 'react'
import './App.css'
import blogPosts from './assets/blogPosts'

function App() {
  return (
    <>
      <div className="container mt-3">
        <h1 className='text-center'>Blog Bio</h1>
        <ul className="list-group mt-3">
          {blogPosts.map((curPost) => (
            <li
              key={curPost.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >{curPost.titolo}</li> ))
         }
         </ul>

      </div>
    </>
  )
}

export default App
