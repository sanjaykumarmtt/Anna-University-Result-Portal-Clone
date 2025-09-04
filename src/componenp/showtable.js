import React, { useEffect } from "react";
import { Getdata, Delet } from "../spring";
import { useState } from "react";
import Imgda from "../assait/download (1).jpg";

import PacmanLoader from "react-spinners/PacmanLoader"; 
// import RiseLoader from "react-spinners/RiseLoader";

function Table() {
    var [getalldata, setgetall] = useState([]);
    var [loging, setloding] = useState(null);


    useEffect(() => {
        logimg();
    }, [])

    async function logimg() {
        var spdata=await Getdata();
        setgetall(spdata.data)
        setloding(spdata.data)
        console.log(getalldata);        
    }
    console.log(loging);
    async function Deletby(delbydb) {
        var dbres = Delet(delbydb)

        alert((await dbres).data + " " + delbydb);

    }



    return (
        <div className="overflow-y-auto  absolute top-[110px] left-[300px] bg-white h-[80vh] w-[160vh] shadow-2xl shadow-black">
            <h1 className="text-black font-bold flex justify-center mt-5">Student Data</h1>
            {loging? <form className="mt-5">
                {getalldata.map((data) => (
                    <div className="inpucoll">
                    <div className="didply w-[200px] hover:scale-105 duration-500 shadow-black shadow-2xl ml-5 mt-3 mb-3 rounded-md text-black text-center">
                        <img src={Imgda}></img>
                        <h3 className="font-bold">{data.name}</h3>
                        <h3>{data.reg_no}</h3>
                        <div className="flex  gap-[76px]">
                        <a href={`/edite/${data.id}`} className=" hover:scale-105 duration-500 font-bold shadow-md shadow-black p-1">UPDATE</a>
                        <button className="hover:scale-105 duration-500 p-1  shadow-md font-bold shadow-black" onClick={()=>Deletby(data.id)}>DELET</button>
                        </div>
                        
                    </div>
                    </div>
                 ))}
             </form> : <div className="text-2xl mt-52"> 
            <PacmanLoader className=" ml-[500px]" color={'#0b0a0a'} size={40}/>
            <h1 className="text-black mr-24 mt-2">Loding...</h1>
            </div>
            }
        </div>
        
    )

}
export default Table
