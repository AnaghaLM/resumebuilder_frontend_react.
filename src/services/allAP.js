import commonAPI from "./commonAPI";
import BASEURL from "./server_url";

//add resume-post-called bh step component
 export const addResumeAPI=async (resume)=>{
  return await  commonAPI('POST',`${BASEURL}/resume`,resume)
}

//edit resume put
export const editResumeAPI=async(id,resume)=>{
  return await commonAPI('PUT',`${BASEURL}/resume/${id}`,resume)
}

//add history post      
//time and image in the (history)
export const addDownloadHistoryAPI=async (history)=>{
  return await  commonAPI('POST',`${BASEURL}/history`,history)
}
//get history-get
export const  getHistoryAPI=async ()=>{
  return await commonAPI('GET',`${BASEURL}/history`,{})
}
//delete history-delete

export const deleteHistoryAPI=async(id)=>{
  
  return await commonAPI('DELETE',`${BASEURL}/history/${id}`,{})


}
//get single resume for editing purpose

export const getSingleResumeAPI=async(id)=>{
  return await commonAPI('GET',`${BASEURL}/resume/${id}`,{})
}
