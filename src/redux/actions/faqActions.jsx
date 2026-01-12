import { ADD_FAQ_REQUEST,ADD_FAQ_SUCCESS,ADD_FAQ_FAILURE } from "./faqTypes.jsx";

export const addFaqRequest = (newFaq)=>async(dispatch)=>{
    try{
        dispatch({type:ADD_FAQ_REQUEST});
        console.log('Adding FAQ:', newFaq);
        const res= await fetch(`${import.meta.env.VITE_FAQ_API}`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(newFaq)
            });
        if(!res.ok){
            throw new Error('Failed to add faq');
        }
        const data = await res.json();
        dispatch({type: ADD_FAQ_SUCCESS, payload: data});

    }catch(error){
        dispatch({type: ADD_FAQ_FAILURE, payload: error.message});
    }
}