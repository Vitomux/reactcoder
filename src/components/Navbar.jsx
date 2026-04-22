import '../css/Navbar.css'
import CartWidget from './CartWidget'

const Navbar = ( ) => {
    
    return (
            <nav className="nav-container">
                    <a href="" className='anchor-nav'>Coder App</a>
                    <a href="" className='anchor-nav'>Nuevos</a>
                    <a href="" className='anchor-nav'>Ofertas</a>
                    <a href="" className='anchor-nav'>Mas Vendidos</a>
                    <CartWidget compra = {15}/>
            </nav>
    )

}

export default Navbar