import React, { useState } from 'react'

function App() {
  const [hidepass , sethidepass] = useState(false)
  const [theme , settheme] = useState(false)
  const [data , setdata] = useState({
    name : '',
    email : '',
    password : ''
  })

  const [error , seterror] = useState({
     name : '',
    email : '',
    password : ''
  })

  function hide(e){
    e.preventDefault()
    sethidepass(!hidepass)
  }

  function thame(e){
    
    e.preventDefault()
    
    settheme(!theme)
  }

  const validation = ()=>{

        const newerror = {}
    let isvalid = true 


        if(data.name===''){
        newerror.name = 'Enter Name Proper'
        isvalid = false
    }

    if(data.email === ''){
      newerror.email = 'Enter Proper Email'
      isvalid = false
    }

    if(data.password.length<6){
      newerror.password = 'Max 6 letter of Password is valid'
      isvalid = false
    }

    seterror(newerror)
    return isvalid

  }

  function onchange(e){
    setdata({
      ...data,
      [e.target.name] : e.target.value
    })
  }

  function onsubmit(e){
    e.preventDefault()
    if(validation()){
      alert(`
        Name : ${data.name},
        Email : ${data.email},
        Password : ${data.password}
        `)
    }

  }


  return (
      
    <div style={{
 backgroundColor: theme ? '#222' : '#fff', 
  color: theme ? '#fff' : '#000',
  minHeight: '100vh',
  padding: '20px', 
  borderWidth: '2px',                    
  borderStyle: 'solid',                   
  borderColor: theme ? '#fff' : '#000' 
    }}>
      
      <button onClick={thame}>{theme?'Change':'Original'}</button>
    
     {theme&&
      
       <form onSubmit={onsubmit}>
        <input type='text' name='name'
        onChange={onchange}
        placeholder='Enter Your Name'/>   


        <input type='text' name='email'
        onChange={onchange}
        placeholder='Enter Your Email'/>


<input type={hidepass?'text':'password'} name='password'
        onChange={onchange}
        placeholder='Enter Your Password'/>

       

<button onClick={hide}>{hidepass?'Hide': 'Show'}</button>
        

        

        {
          error.name&&<p style={{color:'red'}}>{error.name}</p>
        }
        {
          error.email&&<p style={{color:'red'}}>{error.email}</p>
        }
        {
          error.password&&<p style={{color:'red'}}>{error.password}</p>
          
        }
        <button type='submit'>Submit</button>
      </form>

      }
     
    </div>
  )
}

export default App
