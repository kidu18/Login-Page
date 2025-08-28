import React,{useState} from 'react'

const LoginPage = () => {
   const[email,setEmail]=useState('');
   const[password,setPassword]=useState('');
   const[showPassword,setShowPassword]=useState(false);


const handleSubmit=(e)=>{
 e.preventDefault();
 alert('login successfully');
 setEmail('');
 setPassword('');
}

const handlepasswordstrength=(pass)=>{
if(pass.length===0) return '';
if(pass.length<6) return 'weak ❌';
if(/[A-Z]/.test(pass) && /[0-9]/.test(pass) && /[^A-Za-z0-9]/.test(pass)) return 'Strong ✅';
return 'Medium ⚠️';
}

  return (
    <div>
  <form onSubmit={handleSubmit}>
     <h1>Login Page</h1> 

<div>
  <label>Email:</label>
  <input  type='email' value={email} onChange={(e)=>setEmail(e.target.value)} required/>
</div>

<div>
  <label>password:</label>
  <input type={showPassword? 'text' : 'password'} value={password} onChange={(e)=>setPassword(e.target.value)} required/>
</div>


<button type='button' onClick={()=>setShowPassword((prev)=>!prev)}>{showPassword? 'Hide': 'Show'}</button>
<button type='submit' >Login</button>
<p>Password Strength:{handlepasswordstrength(password)} </p>
</form>
    </div>
  )
}

export default LoginPage
