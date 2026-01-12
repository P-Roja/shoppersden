import React from 'react';
import { useState,useEffect } from 'react';
import './Delivery.css';
import { Typography } from '@mui/material';
import { Box, TextField, List, ListItem, ListItemText , Button} from '@mui/material';
import useFilter from '../UseFilter/UseFilter';

function Delivery() {
 const[deliveryIssues,setDeliveryIssues]=useState([]);
 const[loading,setLoading]=useState(false);
 const[error,setError]=useState(null);
 const[selectedIssue, setSelectedIssue]= useState(null);
  useEffect(()=>{ 
    fetch(`${import.meta.env.VITE_DELIVERY_API}`)
    .then((res)=>res.json())
    .then((data)=>{
      setDeliveryIssues(Array.isArray(data.data) ? data.data : []);
      setLoading(false);
    })
    .catch((err) => {
      setError(err);
      setLoading(false);
    });
  },[]);
  if (loading) {
    return <div>Loading Delivery...</div>;
  }

  if (error) {
    return <div>Error loading Delivery: {error.message}</div>;
  }
  if(selectedIssue) {
    return(
      <Box sx={{ p: 2 }}>
      <Typography variant="h6" mb={2}>
        {selectedIssue.question}
      </Typography>
      <Typography  mb={3}>
        {selectedIssue.answer}
      </Typography>
      <Button variant="container" onClick={() => setSelectedIssue(null)}>
       OK
      </Button>
    </Box>
    );
  }
  return (
    <Box sx={{ p: 2 }}>
    
      <List>
        {deliveryIssues.map((issue) => (
          <ListItem key={issue.id} divider>
            <ListItemText
              primary={issue.question} key={issue.question} onClick={() => setSelectedIssue(issue)}
            />
          </ListItem>
        ))}
      </List>  


      
    </Box>
  );
  

}



export default Delivery;