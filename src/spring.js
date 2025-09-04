import axios from 'axios';
var url='http://localhost:8080/api';
        

function DbPost(dbdata){
 return axios.post(url+"/post",dbdata);

}
function Getdata(){
    return axios.get(url+"/get")
}
function GetByid(dataid){

    return(
        axios.get(url+"/getby/"+dataid)
    ) 

}
function Update(updata){
    return axios.put(url+"/update",updata)

}
function Delet(dbdelet){
      return axios.delete(url+"/delete/"+dbdelet)

}
function Pfddow(id){
    return axios.get(url+"/dowpdf/"+id,{responseType:'blob'})
  }

export {DbPost,Getdata,GetByid,Update,Delet,Pfddow}

// export default GetByid