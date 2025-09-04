import image from '../assait/aulo.jpg';
import { useState } from 'react'
import textmag from '../assait/topics.png'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Frent({sendDate}) {
    var [regist, setregist] = useState("");
    var [datatim, setdate] = useState("");

    var [username, setusername] = useState("");
    var [password, setpassword] = useState("");
    var navigate=useNavigate();

    async function getonedata(){
   
        var onedata=await axios.get("http://localhost:8080/api/getonedata?regi="+regist+"&date="+datatim)
       
        if(onedata.data){
            navigate(`/usertable/${onedata.data.id}`)
            // console.log(onedata.data.id)
        }else{
            alert("Incorrect Data")
        }
 }        
        async function uaerpassw(){
            console.log(username+" "+password);
            var usepass=await axios.get("http://localhost:8080/api/lget?usetname="+username+"&passs="+password)
            
            if(usepass.data){
                console.log(usepass);
                navigate("/admin")
            }else{
                alert("Incorrect Uasername Or Password")
            }
            }
    return (
        <div className='absolute flex flex-col top-0 left-0'>
        <div className="pt-0 primary w-[201vh] h-[100vh]">
            <div className="pt-3 pb-3 pl-60">
                <div className="bg-white  w-[130vh] rounded-md h-[97vh]">
                    <div className='flex border-b-4 border-blue-300' >
                        <img className="h-24 ml-20 pt-2" src={image}></img>
                        <img className="h-[90px] pt-2" src={textmag}></img>
                        {/* <h1 className="h-[90px] pt-6 ml-64  text-black">RAKESH UNIVERISTY COLLEGE OF ENGINEERING</h1> */}
                    </div>
                    <div className='brlin h-52 mt-3 rounded-md mx-10 w-[119vh]'>
                        <div className='text-white text-center pt-16'>
 
                            <h1 className='text-3xl'> Welcome to Office of the Controller of Examinations</h1>
                            <h1 className='text-2xl'>Pre-Examination Monitoring System</h1>
                        </div>
                    </div>
                    <div className='flex'>
                        <div className='inputboc'>
                            <div className='ml-5 mt-2'>
                                <h1 className='text-cyan-600 font-bold text-xl'>Admin login</h1>
                            </div>
                            <div className="">
                                <label className='lab'>User Name:</label>
                                <input className='inputbox' type='text' value={username} onChange={(e)=>setusername(e.target.value)} placeholder='rakesvaran'></input><br></br>
                                <div className='ml-4'>
                                    <label className='lab'>Password:</label>

                                    <input className='inputbox' type='password' value={password} onChange={(e)=>setpassword(e.target.value)} placeholder='rakesvaran@03'></input><br></br>
                                </div>

                                <div className='butt'>
                                    <button className='loh' onClick={uaerpassw}>Login</button>
                                </div>

                            </div>
                        </div>
                        <div className='inputboc'>
                            <div className='ml-5 mt-2'>
                                <h1 className='text-cyan-600 font-bold text-xl'>Student login</h1>
                            </div>
                            <div className="">
                                <label className='lab'>Register Number:</label>
                                <input className='inputbox' type='text' value={regist} onChange={(e) => setregist(e.target.value)} placeholder='Enter Namber'></input><br></br>
                                <div className='ml-5'>
                                    <label className='lab'>Date of Birth<br></br>
                                        [MM-DD-YYYY]:</label>

                                    <input className='inputbox' type='Date' value={datatim} onChange={(e) => setdate(e.target.value)}></input><br></br>
                                </div>
                                <div className='butt'>
                                    <button className='loh' onClick={getonedata}>Login</button>
                                </div>
                            </div>
                        </div>
                        <div className='border-2 rounded-md border-black  ml-4 mt-4 h-80 w-60'>
                            <div className='brlin h-4 w- rounded-sm'>
                                <h1 className='pt-0 text-xs text-center text-white'>Attention! All Institutions [View All]</h1>

                                <marquee direction='up' width="100%" height="300px">
                                    <div className='flex flex-col gap-7'>
                                        <div className='text-center text-xl text-blue-800 font-bold'>
                                            * Kind Attention to the Institutions: - Academic and Assessment Schedule - PG (M.E./M.Tech./M.Arch.) - April/May 2022 Examinations (Even Semester - Second Semester) - Click Here
                                        </div>

                                        <div className='text-center text-xl font-bold text-green-700'>
                                            *Kind Attention to the Institutions:
                                            Academic and Assessment Schedule
                                            PG (M.E./M.Tech./M.Arch.) - April/May 2022 Examinations
                                            (Even Semester - Second Semester) - Click Here
                                        </div>
                                    </div>

                                </marquee>



                            </div>


                        </div>
                    </div>

                    <div className='brlin h-11 rounded-md mt-4 w-[130vh]'>

                    </div>

                </div>
            </div>
        </div>      
        </div>
    )
}
export { Frent }
//
// 