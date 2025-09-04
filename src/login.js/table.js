import { Suspense, useEffect } from "react"
import { useState } from "react"
import React from "react";
import image from '../assait/aulo.jpg';
import textmag from '../assait/topics.png'
import { useParams } from 'react-router-dom';
import { GetByid,Pfddow } from "../spring";

function Tables() {
  var { id } = useParams();
  const [onedata, setuserdata] = useState([]);
  var [condi, setconid] = useState(false);

  useEffect(() => {
    lodingdata();
  }, [])

  async function lodingdata() {
    var bydata = await GetByid(id);
    setuserdata(bydata.data);
  }
  async function DownloadPdf(){
    const response= await Pfddow(id)
    const url=window.URL.createObjectURL(new Blob([response.data]))
    const link=document.createElement('a');
    link.href=url;
    link.setAttribute('download','tables.pdf');
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
  }


 
  return (
    <div className="absolute flex flex-col bg-white h-[100vh] w-[201vh] top-0 left-0">

      <div className='flex border-b-4 border-blue-300' >
        <img className="h-24 ml-96 pt-2" src={image}></img>
        <img className="h-[90px] pt-2" src={textmag}></img>
        {/* <h1 className="h-[90px] pt-6 ml-[500PX]  text-black">RAKESH UNIVERISTY COLLEGE OF ENGINEERING</h1> */}
      </div>
         {/* <p className="text-black font-light text-[17px]">Welcome {onedata.name}</p> */}
      <div>
      <div className="flex gap-3 text-white mt-10  ml-64">
        <button className="butoncol rounded-md hover:scale-105 duration-500 pt-1 pb-3 px-2" onClick={() => setconid(false)}>PROFILE</button>
        <button className="butoncol rounded-md hover:scale-105 duration-500 pt-1 pb-3 px-2" onClick={() => setconid(true)}>EXAM RESULT</button>
        <button className="butoncol rounded-md hover:scale-105 duration-500 pt-1 pb-3 px-2" onClick={DownloadPdf}>DOWNLOAD PDF</button>
        <a className="butoncol rounded-md hover:scale-105 duration-500 pt-1 pb-3 px-2" href="/">Go Back</a>
      </div>
      <div className="absolute ml-[240px] resucol top-44  h-[70vh] w-[150vh] shadow-2xl shadow-black ">
        {condi ? <div className="pt-14">
          <div className="border-x-2 border-t-2 pl-2  border w-[1000px]  border-black mx-14">
            <div className="flex gap-5">
              <p>Register Number: </p> <p>{onedata.reg_no}</p>
            </div>
            <div className="flex gap-24">
              <p>Name: </p> <p>{onedata.name}</p>
            </div>
            <div className="flex gap-[84px]">
              <p>Branch : </p> <p>B.E. Computer Science ane Engineering</p>
            </div>

          </div>
          <table className="border-2 border-black h-[350px] w-[1000px] text-center mx-14 ">
            <tr className="border-b-2 border-black butoncol text-white text-center"> <th>Semester</th><th>Subject Code</th><th>Grade</th><th>Result</th></tr>
            <tr><td>{onedata.semsu1}</td><td>{onedata.sub_code1}</td><td>{onedata.grade1}</td><td>{onedata.result1}</td></tr>

            <tr><td>{onedata.semsu2}</td><td>{onedata.sub_code2}</td><td>{onedata.grade2}</td><td>{onedata.result2}</td></tr>

            <tr><td>{onedata.semsu3}</td><td>{onedata.sub_code3}</td><td>{onedata.grade3}</td><td>{onedata.result3}</td></tr>

            <tr><td>{onedata.semsu4}</td><td>{onedata.sub_code4}</td><td>{onedata.grade4}</td><td>{onedata.result4}</td></tr>

            <tr><td>{onedata.semsu5}</td><td>{onedata.sub_code5}</td><td>{onedata.grade5}</td><td>{onedata.result5}</td></tr>

            <tr><td>{onedata.semsu6}</td><td>{onedata.sub_code6}</td><td>{onedata.grade6}</td><td>{onedata.result6}</td></tr>

            <tr><td>{onedata.semsu7}</td><td>{onedata.sub_code7}</td><td>{onedata.grade7}</td><td>{onedata.result7}</td></tr>

            <tr><td>{onedata.semsu8}</td><td>{onedata.sub_code8}</td><td>{onedata.grade8}</td><td>{onedata.result8}</td></tr>
          </table>
        </div>
          :
          <div>
            <h1 className="Titalco mt-28 text-xl">Student Profile</h1>
            <div className="pl-20 pt-10 flex flex-col gap-5">
              <div className="flex gap-20">
                <p className="text-xl font-bold ">Register Nameber </p> <p>{onedata.reg_no}</p>
              </div>
              <div className="flex gap-48">
                <p className="text-xl font-bold ">Name </p> <p>{onedata.name}</p>
              </div>
              <div className="flex gap-32">
                <p className="text-xl font-bold ">Date of Birth</p> <p>{onedata.dob}</p>
              </div>
              <div className="flex gap-[150px]">
                {/* <p className="text-xl font-bold ">Institution</p> <p>5133 - UNIVERSITY COLLEGE OF ENGINEEGING, ARNI</p> */}
                <p className="text-xl font-bold ">Institution</p> <p>9284 - RAKESH UNIVERISTY COLLEGE OF ENGINEERING</p>
              </div>
              <div className="flex gap-44">
                <p className="text-xl font-bold ">Branch</p>  <p>104-B.E.Computer Science and Engineering</p>
              </div>
            </div>
          </div>}
      </div>
      </div>
    </div>

  )
}

export { Tables }


