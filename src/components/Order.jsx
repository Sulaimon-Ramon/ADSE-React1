import { useNavigate } from 'react-router-dom'

function Order () {
    const navigate = useNavigate()

    const handleOrderClick = (e) => {
        e.preventDefault()
        navigate('/main')
    }

    return (
        <form action="">
            <h2 className="firm">Ramon's Pizza place.</h2>

            <label htmlFor="">FirstName</label>
            <input type="text" placeholder="Enter your Firstname"/>
            <label htmlFor="">LastName</label>
            <input type="text" placeholder="Enter your Lastname"/>
            <label htmlFor="">E-mail/PhoneNumber</label>
            <input type="text" placeholder="Enter your E-mail / Phonenumber" />
            <label htmlFor="">Password</label>
            <input type="password" placeholder="Enter your Password"/>

            <button type="button" className="btn1" onClick={handleOrderClick}>Order Now!</button>
        </form>
    )
}

export default Order