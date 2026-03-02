import './App.css'
import Board from './components/Board'

const App = () => {

  return (
    <div className="App">
      <img 
  src="/images/banner.jpg" 
  alt="Tech workspace banner" 
  className="banner"
/> 
      <h1>CCNY Tech Community Board</h1>
      <h2>Events + resources for students (internships, skills, and support)</h2>

      <Board />
    </div>
  )
}

export default App
