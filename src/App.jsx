import Button from './components/Button'
import Navbar from './components/Navbar'
import ThemeContext from './context/ThemeContext'

const App = () => {
  return (
    <ThemeContext>
      <Navbar />
      <Button />
    </ThemeContext>
  )
}

export default App