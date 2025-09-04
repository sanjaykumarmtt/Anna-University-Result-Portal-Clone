import React from 'react'
function Login() {

    return (
        <div className="h-[100vh] bg-slate-500 pt-32 ">
            
            {/* absolute top-[68px] left-[330px] */}
            <nav className='font-bold text-2xl ml-[360px] pb-3'>Student Result Portal</nav>

            <div className='flex justify-center ml-72'>
                
                <div className='bocex'>
                    <h1>Student</h1>
                    <h3 className='font-bold '>Excellence Manager system</h3>
                    <div>
                        <span>Username:</span>  <input className='inputstyl' type='text' placeholder='Username' />
                    </div>
                    <div>
                        <span>Password:</span>  <input className='inputstyl' type='password' placeholder='password' />
                    </div>
                    <div>
                         <button >Login</button>
                         
                    </div>
                </div>
                <div className='bocex'>
                    <h1>Admin Login</h1>
                    <h3 className='font-bold'>Excellence Manager system</h3>
                    <div>
                        <span>Username:</span>  <input className='inputstyl' type='text' placeholder='Username' />
                    </div>
                    <div>
                        <span>Password: </span> <input className='inputstyl' type='password' placeholder='password' />
                    </div>
                </div>
            </div>
            
        </div>
    )
}
export default Login