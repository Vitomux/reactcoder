
import './App.css'
import Navbar from './components/Navbar'
import ItemsListContainer from './components/ItemsListContainer'

function App( ) {
/*   const data = {
    saludo: "bienvenidos a mi app",
    alumno: "Camila"
  } */

  return (
    <>
      <Navbar/>
      <ItemsListContainer saludo="Bienvenidos a mi app" alumno = "Vito"/>
    </>
  )
}

export default App
