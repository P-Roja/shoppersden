import React from 'react';
import { useState,useEffect } from 'react';
import './FAQ.css';
import { Accordion, AccordionSummary, Typography, TextField } from '@mui/material';
import { Box,Stack,Pagination } from '@mui/material';
import  ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import useFilter from '../UseFilter/UseFilter';

function FAQ() {
 const[faqsList,setFaqsList]=useState([]);
 const[loading,setLoading]=useState(false);
 const[error,setError]=useState(null);
 const[expanded, setExpanded]=useState(false);
 const [totalPages, setTotalPages] = React.useState(1);
 const [totalItems, setTotalItems] = React.useState(0);
 const [page, setPage] = React.useState(1);
 const [limit, setLimit] = React.useState(2);
 const{title,search,setSearch, items}=useFilter("Faqs",faqsList);

  useEffect(()=>{ 
    fetch(`${import.meta.env.VITE_FAQ_API}?page=${page}&limit=${limit}`)
    .then((res)=>res.json())
    .then((data)=>{
      setFaqsList(Array.isArray(data.faqsList) ? data.faqsList : []);
      setTotalItems(data.totalItems || 0);
      setTotalPages(data.totalPages || 1);
      setLoading(false);
    })
    .catch((err) => {
      setError(err);
      setLoading(false);
    }).finally(() => setLoading(false));
  }, [page, limit]);
  
  if (loading) {
    return <div>Loading FAQ...</div>;
  }

  if (error) {
    return <div>Error loading FAQ: {error.message}</div>;
  }

  const handleChange = (id) => {
    setExpanded (expanded=== id ? false: id);
  }
  return (
     <div className="books-container">
      {
     
    <Box sx={{ p: 2 }}>
      <Typography variant="h4"  gutterBottom sx={{textAlign:"center"}}>
        Frequently Asked Question
      </Typography>    
        <TextField fullWidth label="Search FAQ" value={search} 
            onChange={(e) => setSearch(e.target.value)} sx={{ mb: 2 }} />
      {items.map((faq) => (
        <Accordion key ={faq.id} expanded={expanded===faq.id} onChange={() => 
          handleChange(faq.id)}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
             <Typography variant="h6" fontWeight="bold" > 
              {faq.question}
             </Typography>
          </AccordionSummary>
          <AccordionSummary>
            <Typography variant="h6" color="text.secondary">
              {faq.answer}
             </Typography>
          </AccordionSummary>
          </Accordion>
      ))}

    </Box>
  }<Stack spacing={2} sx={{ marginTop: '10px', marginBottom: '10px', alignItems: 'center' }}>
        <Pagination 
          count={totalPages}
          page={page} 
          onChange={(event, value) => setPage(value)} 
          color="primary" 
           disabled={loading || totalPages <= 1}
        />
      </Stack>
   </div>);


}


export default FAQ;