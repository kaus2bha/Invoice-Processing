package com.InvoiceProcessor.Server.controller;

import com.InvoiceProcessor.Server.model.Invoice;
import com.InvoiceProcessor.Server.services.InvoiceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/invoice")
@CrossOrigin
public class InvoiceController {
    @Autowired
    private InvoiceService invoiceService;
    @PostMapping
    public Invoice addInvoice(@RequestBody Invoice invoice){
        return this.invoiceService.addInvoice(invoice);
    }

    @GetMapping
    public List<Invoice> getInvoices(){
        return this.invoiceService.getInvoices();
    }

//    @DeleteMapping("/{id}")
//    public ResponseEntity<Void> deleteInvoice(@PathVariable Long id){
//        invoiceService.deleteInvoice(id);
//        return ResponseEntity.noContent().build();
//    }
    @DeleteMapping("/{id}")
    public void deleteInvoice(@PathVariable Long id) {
        invoiceService.deleteInvoice(id);
    }

}
