import { Button,  Table, TableBody, TableCell, TableHead, TableRow, Typography, styled
} from "@mui/material";

const StyledTable = styled(Table)({
  width: '90%',
  margin: '50px 0 0 50px',
  tableLayout: 'fixed',
  '& thead th': {
    fontSize: 18,
    background: '#000000',
    color: '#FFFFFF'
  },
  '& tbody td': {
    fontSize: 16
  },
    '& tbody tr:hover': {
    backgroundColor: '#fffbf2',
    cursor: 'pointer'
  }
});


const Invoices = ({invoices, removeInvoice}) => {


  return (
    <StyledTable>
      <TableHead>
        <TableRow>
          <TableCell>Client</TableCell>
          <TableCell>Product</TableCell>
          <TableCell>Amount</TableCell>
          <TableCell>Date</TableCell>
          <TableCell>Status</TableCell>
          <TableCell>Action</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {invoices && Array.isArray(invoices) && invoices.length > 0 ?
          invoices.map(inv => (
            <TableRow key={inv.id}>
              <TableCell>{inv.clientName}</TableCell>
              <TableCell>{inv.productName}</TableCell>
              <TableCell>{inv.amount}</TableCell>
              <TableCell>{inv.date}</TableCell>
              {/* <TableCell>{inv.status}</TableCell> */}
              <TableCell>{inv.action}</TableCell>
              <TableCell>
                <Button variant="contained" 
                color="success"
                onClick={() => removeInvoice(inv.id)}>
                  Mark Done
                </Button>
              </TableCell>
            </TableRow>
          ))
        :(
            <TableRow>
                <TableCell
                colSpan={6}
                align="center"
                sx={{ fontSize: 18, padding: 4 }}
                >
                No Pending Invoices Available
                </TableCell>
            </TableRow>
        )}
      </TableBody>
    </StyledTable>
  );
};

export default Invoices;
