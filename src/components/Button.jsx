const Button = ({text, setText, count, setCount}) => {
    const resta = ( ) => {
        if (count < 1) {
            setText("No hay mas")
        } else {
            setText("Count is")
            setCount(count - 1)
        }
    }
    return (
        <button onClick={resta} className="vito-btn">Resta</button>
    )
}
export default Button