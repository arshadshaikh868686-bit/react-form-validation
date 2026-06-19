import React, { useState } from 'react'

function App(){
  const[data , setdata] = useState({
    name : '',
    email : '',
    password:''
  });
  
  const [error , seterror] = useState({
    name : '',
    email : '',
    password:'' 
  });

  const [showpassword , setshowpassword] = useState(false)

  function PasswordVisibility(e){
    e.preventDefault()
    setshowpassword(!showpassword)
  }

  function validation(){
    const newerror = {}
    let isvalid = true

    if(data.name === ''){
      newerror.name = 'Enter Proper Name'
      isvalid = false
    };

    if(data.email === ''){
      newerror.email = 'Enter Proper Email'
      isvalid = false
    };

    if(data.password === '' && data.password.length<6){
      newerror.password = 'Enter Proper Password'
      isvalid = false
    };

    seterror(newerror)
    return isvalid
  }

  function onchange(e){
    setdata({
      ...data,
      [e.target.name] : e.target.value
    })
  };

  function onsubmit(e){
    e.preventDefault()
    if(validation()){
      alert(
        `
       Name : ${data.name}
       Email : ${data.email}
       Password : ${data.password} 
        `
      )
    };
  }

  return (
    <div className='flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8'>
      
      <div className="w-full max-w-md space-y-6 rounded-xl bg-white p-8 shadow-lg ring-1 ring-gray-100">
        
        <div className="text-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Create an Account</h2>
          <p className="text-xs text-gray-500 mt-1">Please enter your details below.</p>
        </div>

        <form onSubmit={onsubmit} className="space-y-5">
          
          <div className="w-full">
            <label className="block text-xs font-medium text-gray-700 mb-1.5">Full Name</label>
            <input 
              type='text'
              name='name'
              placeholder='Enter Your Name'
              className={`w-full rounded-lg border bg-white px-3.5 py-2 text-sm text-gray-900 placeholder-gray-400 shadow-sm transition duration-200 outline-none focus:ring-4 ${
                error.name ? 'border-red-400 focus:border-red-500 focus:ring-red-500/10' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-100'
              }`}
              onChange={onchange}
            />
            {error.name && (
              <p className='text-red-500 font-medium text-xs mt-1.5 flex items-center gap-1'>
                ⚠️ {error.name}
              </p>
            )}
          </div>

          <div className="w-full">
            <label className="block text-xs font-medium text-gray-700 mb-1.5">Email Address</label>
            <input 
              type='email'
              name='email'
              placeholder='Enter Your Email'
              className={`w-full rounded-lg border bg-white px-3.5 py-2 text-sm text-gray-900 placeholder-gray-400 shadow-sm transition duration-200 outline-none focus:ring-4 ${
                error.email ? 'border-red-400 focus:border-red-500 focus:ring-red-500/10' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-100'
              }`}
              onChange={onchange}
            />
            {error.email && (
              <p className='text-red-500 font-medium text-xs mt-1.5 flex items-center gap-1'>
                ⚠️ {error.email}
              </p>
            )}
          </div>

          <div className="w-full">
            <label className="block text-xs font-medium text-gray-700 mb-1.5">Password</label>
            <div className='relative flex items-center'>
              <input 
                type={showpassword ? 'text' : 'password'}
                name='password'
                placeholder='Enter Your Password'
                className={`w-full rounded-lg border bg-white pl-3.5 pr-12 py-2 text-sm text-gray-900 placeholder-gray-400 shadow-sm transition duration-200 outline-none focus:ring-4 ${
                  error.password ? 'border-red-400 focus:border-red-500 focus:ring-red-500/10' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-100'
                }`}
                onChange={onchange}
              />
              
              <button 
                onClick={PasswordVisibility} 
                className='absolute right-0 inset-y-0 flex items-center justify-center w-12 text-gray-400 hover:text-gray-600 focus:outline-none text-base transition-colors duration-150'
                type="button"
              >
                {showpassword ? '❌' : '👁️'}
              </button>
            </div>
            {error.password && (
              <p className='text-red-500 font-medium text-xs mt-1.5 flex items-center gap-1'>
                ⚠️ {error.password}
              </p>
            )}
          </div>

          
          <button 
            className='w-full flex justify-center items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-blue-100 disabled:opacity-50 disabled:pointer-events-none mt-2' 
            type='submit'
          >
            Submit
          </button>

        </form>
      </div>
    </div>
  )
}

export default App
