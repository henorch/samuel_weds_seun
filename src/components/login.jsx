import { useState } from "react"
import './general.css'


export default function Login(){
    const [data, setData] = useState({
        username:'',
        password:''
    })

    const handleChange =(e)=>{
        const {name, value} = e.target;
        setData((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(
            data
        );
        
    }
    return(
        <div className="main">
            <h2>Login</h2>
            <form>
                <tr><label>Username:</label>
                <input placeholder="username"
                name="username"
                type="text"
                value={data.username}
                onChange={handleChange}/>
                </tr>
                 <tr><label>password:</label>
                <input placeholder="password"
                type="password"
                name="password"
                value={data.password}
                onChange={handleChange}/>
                </tr>
                <button onClick={handleSubmit}>Submit</button>
            </form>
        </div>
    )
}