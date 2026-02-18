import { Box, Typography, TextField, Button, styled } from "@mui/material"
import { useState } from "react"
import { saveInvoice } from "../Services/api"

const Component= styled(Box)({
    marginTop: 20,
    '& > p': {
        fontSize: 26,
        marginBottom: 10
    },
    '& > div >div' : {
        marginRight: 20,
        minWidth: 200
    }
})

const DefaultObj ={
        clientName: '',
        productName: '',
        amount: '',
        date: '',
        action: 'Pending'
}

const AddInvoice = ({setAddInvoice}) => {
    const [invoice, setInvoice] = useState(DefaultObj);

    const onValueChange = (e) => {
        setInvoice({...invoice, [e.target.name]: e.target.value});
    }

    const addNewInvoice = async () => {
        //   await saveInvoice({...invoice, amount: Number(invoice['amount']) });
        try {
            const result = await saveInvoice({
                ...invoice,
                amount: Number(invoice.amount)
            });
            console.log("Saved invoice:", result);
            } catch (err) {
            console.error("Failed to save invoice");
            
            setAddInvoice(false);
            }

    }

    return (
        <Component>
            <Typography variant="h6">Add Invoice</Typography>
            <Box>
                <TextField 
                label="Client Name" 
                variant="outlined" 
                onChange={(e) => onValueChange(e)}
                name="clientName"
                autoComplete="off"
                />


                <TextField 
                label="Product Name" 
                variant="outlined" 
                onChange={(e) => onValueChange(e)}     
                name= "productName"
                autoComplete="off"
                />


                <TextField 
                label="Amount" 
                variant="outlined" 
                type= "number"
                onChange={(e) => onValueChange(e)}
                name= "amount"
                autoComplete="off"
                 />


                <TextField  
                label="Date" 
                variant="outlined"  
                type =  "date"
                onChange={(e) => onValueChange(e)}
                name="date"
                autoComplete="off"
                />

                <Button variant="contained" 
                onClick ={() => addNewInvoice()}
                > Add Invoice </Button>
            </Box>
        </Component>
    )
}
export default AddInvoice; 