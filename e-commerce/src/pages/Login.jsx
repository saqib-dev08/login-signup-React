import React, { useState } from 'react'
import {Link} from 'react-router-dom'
import Signup from './Signup'
import { useNavigate } from 'react-router-dom'
import './Login.css'

const Login = () => {
    const navigate = useNavigate();
const [userEmail, setUserEmail] = useState("");
console.log(userEmail);

const [userPass, setUserPass] = useState("");
console.log(userPass);

const loginUser = {
    Email: userEmail,
    Password: Number(userPass)
};
const loggedUser = [];
loggedUser.push(loginUser);

console.log(loginUser, 'lginUser');

    const storedUsers = JSON.parse(localStorage.getItem('User'));
    console.log(storedUsers, "storeduser");


  return (
  <div className="login-page">
    <div className='login-card'>
        <h2>LOGIN</h2>
        <form onSubmit={function(){
    let matchEmail = storedUsers.filter((users) => users.Email === loginUser.Email);
  
    matchEmail.map((value) => {
    
    if(matchEmail.length < 1){
            alert("Invalid Email or Password!")
    }else if(value.Password !== loginUser.Password){
            alert("Invalid Email or Password!");
            }else{
                navigate('/');
               localStorage.setItem("LoggedUser", JSON.stringify(matchEmail));
            }
   })
    console.log(matchEmail, "match email");
    console.log(matchEmail.Password, "match pass");
    }}>
        <div className='inputs'>
        <label>Email:</label><input type="email" placeholder='Enter your email' onChange={(e) =>{setUserEmail(e.target.value)}} required/>
<label>Password:</label><input type="password" placeholder='Enter your password' onChange={(e) =>{setUserPass(e.target.value)}} required/>
</div>
<div className="login-btn">
<input className='login' type="submit" value="LOGIN" />
<p className="signup-acc">Don't have an account? <Link to='/signup'><span>SignUp</span></Link></p>
</div>
</form>
    </div>
  </div>
  )
}

export default Login