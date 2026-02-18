import React from "react";
import Header from "../Components/Header";
import {Box, Typography, Button} from '@mui/material';
import AddInvoice from "../Components/AddInvoice";
import { useState, useEffect } from "react";
import Invoices from "../Components/invoices";
import { getAllInvoices, deleteInvoice } from "../Services/api";


const Home = () => {

    const [addInvoice, setAddInvoice] = useState(false);
    const [invoices, setInvoices] = useState([]);

   useEffect(() => {
  const getData = async () => {
    try {
      const response = await getAllInvoices();

      console.log("API response:", response);

      // ENSURE array
      if (Array.isArray(response)) {
        setInvoices(response);
      } else {
        setInvoices([]);
      }
    } catch (err) {
      console.error("Fetch failed", err);
      setInvoices([]); // fail-safe
    }
  };

  getData();
}, [addInvoice]);


    const toggleInvoice= () => {
        setAddInvoice( true);
    }

const removeInvoice = async (id) => {
    await deleteInvoice(id);
    const updatedInvoices = invoices.filter((inv) => inv.id !== id);    
    setInvoices(updatedInvoices);
  }

    return ( 
        <React.Fragment>
            <Header />
            <Box>   
                <Typography variant="h4">Pending Invoices</Typography>
                { !addInvoice && <Button 
                variant="contained" 
                style ={{marginTop: 15}}
                onClick= {() => toggleInvoice()}
                > Add Invoice</Button>
                }
                {addInvoice && <AddInvoice setAddInvoice={setAddInvoice}/>}
                <Box>
                    <Invoices invoices = {invoices} removeInvoice={removeInvoice}/>
                </Box>
            </Box>
        </React.Fragment>
    )
  
}

export default Home;
