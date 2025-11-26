import { useState } from "react"



export default function SignUp(){
    const [data, setData] = useState({
        firstname:'',
        lastname:'',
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
        <div>
            <h2>Login</h2>
            <form>
                  <tr><label>firstname:</label>
                <input placeholder="firstname"
                name="firstname"
                type="text"
                value={data.firstname}
                onChange={handleChange}/>
                </tr>
                  <tr><label>lastname:</label>
                <input placeholder="lastname"
                name="lastname"
                type="text"
                value={data.lastname}
                onChange={handleChange}/>
                </tr>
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