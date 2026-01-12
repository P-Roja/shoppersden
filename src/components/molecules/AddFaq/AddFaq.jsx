import React, { use } from 'react';

import './AddFaq.css';

import {Box,TextField,Button,Stack, Typography, Alert, Divider,List,ListItem,ListItemText} from '@mui/material';
import { useSelector } from 'react-redux';
import { useState } from 'react';
import { addFaqRequest } from '../../../redux/actions/faqActions';
import { useDispatch } from 'react-redux';


function AddFaq() {
    const dispatch=useDispatch();
    
    const {loading,error,faqs}=useSelector((state)=>state.faqState);
    const[form,setForm]=useState({
        question:"",
        answer:"",
    })

    const handleChange=(e)=>{
       setForm((p=>{
        return{
            ...p,
            [e.target.name]:e.target.value
        }
        }))
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        // Dispatch action to add FAQ
        const question=form.question;
        const answer=form.answer;
        console.log('Form submitted with:', form);
        if(!question||!answer){
            return;
        }
        dispatch(addFaqRequest({question,answer}));
        setForm({
            question:"",
            answer:""
        });
    }
    return(
        <Box sx={{p:3,maxWidth:600,margin:"auto"}}>
            <Typography variant="h4" gutterBottom sx={{mb:3,textAlign:"center"}}>
                Admin Panel - Add New FAQ
            </Typography>
            {error && <Alert sx={{mb:2}} severity="error">{error}</Alert>}
            <Box component="form" onSubmit={handleSubmit}  sx={{display:"flex",flexDirection:"column",gap:2}}>
            <Stack spacing={2}>
                
                <TextField label="Question" name="question" value={form.question} onChange={handleChange} variant="outlined">

                </TextField>
                <TextField label="Answer" name="answer" value={form.answer} onChange={handleChange} variant="outlined">

                </TextField>
                <Button type="submit" variant="contained" color="primary" disabled={loading}>{loading?"Adding...":"Add Faq"}</Button>
           
        
        </Stack>
        </Box>
        <Divider sx={{my:4}}/>
        <Typography variant="h5" gutterBottom>
            FAQ in Redux Store: {faqs.length}
        </Typography>
       
        </Box>
    )
}



export default AddFaq;