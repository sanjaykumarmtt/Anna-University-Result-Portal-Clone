import React, { useEffect } from 'react'
import { useState } from 'react'
import { useParams } from 'react-router-dom';
import { GetByid,Update } from '../spring'

const Newdatsave = () => {
    var {id}=useParams();

    const [name,setname]=useState("");
    const [reg_no,setRegnamber]=useState("");
    const [dob,setDate]=useState("");

    const [semsu1,setsemsu1]=useState("");
    const [semsu2,setsemsu2]=useState("");
    const [semsu3,setsemsu3]=useState("");
    const [semsu4,setsemsu4]=useState("");
    const [semsu5,setsemsu5]=useState("");
    const [semsu6,setsemsu6]=useState("");
    const [semsu7,setsemsu7]=useState("");
    const [semsu8,setsemsu8]=useState("");

    const [sub_code1,setsub_code1]=useState("");
    const [sub_code2,setsub_code2]=useState("");
    const [sub_code3,setsub_code3]=useState("");
    const [sub_code4,setsub_code4]=useState("");
    const [sub_code5,setsub_code5]=useState("");
    const [sub_code6,setsub_code6]=useState("");
    const [sub_code7,setsub_code7]=useState("");
    const [sub_code8,setsub_code8]=useState("");

    const [grade1,setgrade1]=useState("");
    const [grade2,setgrade2]=useState("");
    const [grade3,setgrade3]=useState("");
    const [grade4,setgrade4]=useState("");
    const [grade5,setgrade5]=useState("");
    const [grade6,setgrade6]=useState("");
    const [grade7,setgrade7]=useState("");
    const [grade8,setgrade8]=useState("");

    const [result1,setresult1]=useState("");
    const [result2,setresult2]=useState("");
    const [result3,setresult3]=useState("");
    const [result4,setresult4]=useState("");
    const [result5,setresult5]=useState("");
    const [result6,setresult6]=useState("");
    const [result7,setresult7]=useState("");
    const [result8,setresult8]=useState("");

    useEffect(()=>{
        lodingdata();
    },[])
    async function lodingdata() {
      var bydata= await GetByid(id);
    setname(bydata.data.name)
    setRegnamber(bydata.data.reg_no);
    setDate(bydata.data.dob);

    setsemsu1(bydata.data.semsu1)
    setsemsu2(bydata.data.semsu2)
    setsemsu3(bydata.data.semsu3)
    setsemsu4(bydata.data.semsu4)
    setsemsu5(bydata.data.semsu5)
    setsemsu6(bydata.data.semsu6)
    setsemsu7(bydata.data.semsu7)
    setsemsu8(bydata.data.semsu8)

    setsub_code1(bydata.data.sub_code1)
    setsub_code2(bydata.data.sub_code2)
    setsub_code3(bydata.data.sub_code3)
    setsub_code4(bydata.data.sub_code4)
    setsub_code5(bydata.data.sub_code5)
    setsub_code6(bydata.data.sub_code6)
    setsub_code7(bydata.data.sub_code7)
    setsub_code8(bydata.data.sub_code8)

    setgrade1(bydata.data.grade1)
    setgrade2(bydata.data.grade2)
    setgrade3(bydata.data.grade3)
    setgrade4(bydata.data.grade4)
    setgrade5(bydata.data.grade5)
    setgrade6(bydata.data.grade6)
    setgrade7(bydata.data.grade7)
    setgrade8(bydata.data.grade8)

    setresult1(bydata.data.result1)
    setresult2(bydata.data.result2)
    setresult3(bydata.data.result3)
    setresult4(bydata.data.result4)
    setresult5(bydata.data.result5)
    setresult6(bydata.data.result6)
    setresult7(bydata.data.result7)
    setresult8(bydata.data.result8)
    }
    // console.log(onedata)
    async  function UPdatedb(){
    var updata={id,name,dob,reg_no,
                 semsu1,semsu2,semsu3,semsu4,semsu5,semsu6,semsu7,semsu8,
                 sub_code1,sub_code2,sub_code3,sub_code4,sub_code5,sub_code6,sub_code7,sub_code8,
                 grade1,grade2,grade3,grade4,grade5,grade6,grade7,grade8,
                 result1,result2,result3,result4,result5,result6,result7,result8
                } 
        console.log(name)
        console.log(dob)
        console.log(reg_no)
          var resp= Update(updata);
         alert((await resp).data);
    }
    return (
        <form>
            <div>
                   <div className='absolute top-[80px] left-[660px] h-[80vh] w-[210vh] bg-white shadow-2xl shadow-black'>
                    <h1 className="text-black font-bold mt-8">UPDATE</h1>
                <div className=' flex flex-col gap-5 mt-10'>
                    <div className='flex px-5 gap-2 pt-5 '>
                        <div>
                        <label className=" ">Semester 1</label><input className='textboxes' type='text' value={semsu1} onChange={(e) => { setsemsu1(e.target.value);console.log(semsu1)}} placeholder='Sementer number'></input>
                        </div>

                        <div>
                        <label>Semester 2</label>
                        <input className='textboxes' type='text' value={semsu2} onChange={(e) => { setsemsu2(e.target.value);console.log(semsu2) }} placeholder='Sementer number'></input>
                        </div>

                        <div>
                        <label>Semester 3</label>
                        <input className='textboxes' type='text' value={semsu3} onChange={(e) => {setsemsu3(e.target.value);console.log(semsu3) }} placeholder='Sementer number'></input>
                        </div>

                        <div>
                        <label>Semester 4</label>
                        <input className='textboxes' type='text' value={semsu4} onChange={(e) => { setsemsu4(e.target.value);console.log(semsu4) }} placeholder='Sementer number'></input>
                       </div>

                        <div>
                        <label>Semester 5</label>
                        <input className='textboxes' type='text' value={semsu5} onChange={(e) => { setsemsu5(e.target.value);console.log(semsu5) }} placeholder='Sementer number'></input>
                        </div>
                         
                        <div>
                        <label>Semester 6</label>
                        <input className='textboxes' type='text' value={semsu6} onChange={(e) => { setsemsu6(e.target.value);console.log(semsu6) }} placeholder='Sementer number'></input>
                        </div>

                        <div>
                        <label>Semester 7</label>
                        <input className='textboxes' type='text' value={semsu7} onChange={(e) => { setsemsu7(e.target.value);console.log(semsu7) }} placeholder='Sementer number'></input>
                        </div>

                        <div>
                        <label>Semester 8</label>
                        <input className='textboxes' type='text' value={semsu8} onChange={(e) => { setsemsu8(e.target.value);console.log(semsu8) }} placeholder='Sementer number'></input>
                        </div>
                    </div>
                    <div className='flex px-5 gap-2 pt-5 '>
                     <div>
                        <label className="">Subject Code 1</label><input className='textboxes' type='text' value={sub_code1} onChange={(e) => { setsub_code1(e.target.value);console.log(sub_code1) }} placeholder='Sementer number'></input>
                        </div>

                        <div>
                        <label>Subject Code 2</label>
                        <input className='textboxes' type='text' value={sub_code2} onChange={(e) => { setsub_code2(e.target.value);console.log(sub_code2) }} placeholder='Sementer number'></input>
                        </div>

                        <div>
                        <label>Subject Code 3</label>
                        <input className='textboxes' type='text' value={sub_code3} onChange={(e) => { setsub_code3(e.target.value);console.log(sub_code3) }} placeholder='Sementer number'></input>
                        </div>

                        <div>
                        <label>Subject Code 4  </label>
                        <input className='textboxes' type='text' value={sub_code4} onChange={(e) => { setsub_code4(e.target.value);console.log(sub_code4) }} placeholder='Sementer number'></input>
                        </div>

                        <div>
                        <label>Subject Code 5  </label>
                        <input className='textboxes' type='text' value={sub_code5} onChange={(e) => { setsub_code5(e.target.value);console.log(sub_code5) }} placeholder='Sementer number'></input>
                        </div> 

                        <div>
                        <label>Subject Code 6</label>
                        <input className='textboxes' type='text' value={sub_code6} onChange={(e) => { setsub_code6(e.target.value);console.log(sub_code6) }} placeholder='Sementer number'></input>
                        </div>

                        <div>
                        <label>Subject Code 7</label>
                        <input className='textboxes' type='text' value={sub_code7} onChange={(e) => { setsub_code7(e.target.value);console.log(sub_code7) }} placeholder='Sementer number'></input>
                        </div>

                        <div>
                        <label>Subject Code 8</label>
                        <input className='textboxes' type='text' value={sub_code8} onChange={(e) => { setsub_code8(e.target.value);console.log(sub_code8) }} placeholder='Sementer number'></input>
                        </div>                   
                    </div>
                    <div className='flex px-5 gap-2 pt-5 '>
                    <div>
                        <label className="">grade1 </label><input className='textboxes' type='text' value={grade1} onChange={(e) => { setgrade1(e.target.value);console.log(grade1) }} placeholder='Sementer number'></input>
                    </div>

                    <div>
                        <label>grade 2 </label>
                        <input className='textboxes' type='text' value={grade2} onChange={(e) => { setgrade2(e.target.value);console.log(grade2) }} placeholder='Sementer number'></input>
                    </div>

                    <div>
                        <label>grade 3 </label>
                        <input className='textboxes' type='text' value={grade3} onChange={(e) => { setgrade3(e.target.value);console.log(grade3) }} placeholder='Sementer number'></input>
                    </div>

                    <div>
                        <label>grade 4</label>
                        <input className='textboxes' type='text' value={grade4} onChange={(e) => { setgrade4(e.target.value);console.log(grade4) }} placeholder='Sementer number'></input>
                    </div>
                    <div> 
                        <label>grade 5</label>
                        <input className='textboxes' type='text' value={grade5} onChange={(e) => { setgrade5(e.target.value);console.log(grade5) }} placeholder='Sementer number'></input>
                    </div>  

                     <div>  
                        <label>grade 6</label>
                        <input className='textboxes' type='text' value={grade6} onChange={(e) => { setgrade6(e.target.value);console.log(grade6) }} placeholder='Sementer number'></input>
                    </div>

                     <div>  
                        <label>grade 7</label>
                        <input className='textboxes' type='text' value={grade7} onChange={(e) => { setgrade7(e.target.value);console.log(grade7) }} placeholder='Sementer number'></input>
                    </div> 

                    <div>
                        <label>grade 8</label>
                        <input className='textboxes' type='text' value={grade8} onChange={(e) => { setgrade8(e.target.value);console.log(grade8) }} placeholder='Sementer number'></input>
                    </div>  
                    </div>
                    <div className='flex px-5 gap-2 pt-5 '>
                    <div>
                        <label className="">Result 1 </label><input className='textboxes' type='text' value={result1} onChange={(e) => { setresult1(e.target.value);console.log(result1) }} placeholder='Sementer number'></input>
                    </div> 

                    <div>  
                        <label>Result 2</label>
                        <input className='textboxes' type='text' value={result2} onChange={(e) => { setresult2(e.target.value);console.log(result2) }} placeholder='Sementer number'></input>
                    </div>

                    <div>
                        <label>Result 3</label>
                        <input className='textboxes' type='text' value={result3} onChange={(e) => { setresult3(e.target.value);console.log(result3) }} placeholder='Sementer number'></input>
                        </div>  

                        <div>
                        <label>Result 4</label>
                        <input className='textboxes' type='text' value={result4} onChange={(e) => { setresult4(e.target.value);console.log(result4) }} placeholder='Sementer number'></input>
                        </div>

                        <div>
                        <label>Result 5 </label>
                        <input className='textboxes' type='text' value={result5} onChange={(e) => { setresult5(e.target.value);console.log(result5) }} placeholder='Sementer number'></input>
                        </div>

                        <div>
                        <label>Result 6 </label>
                        <input className='textboxes' type='text' value={result6} onChange={(e) => { setresult6(e.target.value);console.log(result6) }} placeholder='Sementer number'></input>
                        </div>

                        <div>
                        <label>Result 7</label>
                        <input className='textboxes' type='text' value={result7} onChange={(e) => { setresult7(e.target.value);console.log(result7) }} placeholder='Sementer number'></input>
                        </div>

                        <div>
                        <label>Result 8</label>
                        <input className='textboxes' type='text' value={result8} onChange={(e) => { setresult8(e.target.value);console.log(result8) }} placeholder='Sementer number'></input>
                        </div>
                    </div>
                    </div>
                    <button className='px-4 py-1 ml-[88%] mt-14 bg-blue-500 text-cyan-50 font-bold rounded-lg hover:scale-110 duration-150' onClick={UPdatedb}>Update</button> 
                </div>
                <div className='absolute top-[150px] left-[270px] h-[50vh] w-[50vh] bg-white shadow-2xl shadow-black'>
                    <div className='flex flex-col gap-3 px-6 mt-20 text-xl'>
                    <label>Enter Name</label>
                        <input className='textboxes' type='text' value={name} onChange={(e) => { setname(e.target.value); console.log(name) }} placeholder='type onliy namber'></input>
                        <label>Data of Birth</label>
                        <input className='textboxes' type='date' value={dob} onChange={(e) => { setDate(e.target.value);console.log(dob) }} placeholder='type onliy namber'></input>
                        <label>Enter Regnumber</label>
                        <input className='textboxes' type='number' value={reg_no} onChange={(e) => { setRegnamber(e.target.value);console.log(reg_no) }} placeholder='type onliy namber'></input>
                      
                    </div>
                </div> 
            
            </div>
         </form> 
    )
}
export default Newdatsave
 