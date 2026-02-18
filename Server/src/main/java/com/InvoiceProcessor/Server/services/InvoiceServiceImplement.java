package com.InvoiceProcessor.Server.services;

import com.InvoiceProcessor.Server.dao.InvoiceDAO;
import com.InvoiceProcessor.Server.model.Invoice;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InvoiceServiceImplement implements InvoiceService{
    @Autowired
    InvoiceDAO invoiceDao;

    @Override
    public Invoice addInvoice(Invoice invoice) {
        return invoiceDao.save(invoice);
    }

    @Override
    public List<Invoice> getInvoices() {
        return invoiceDao.findAll();
    }

    @Override
    public Invoice deleteInvoice(Long id){
        Invoice invoice = invoiceDao.findById(id)
                .orElseThrow(()-> new RuntimeException
                        ("Invoice not found with id :" + id));
        invoiceDao.delete(invoice);
        return invoice;
    }
}
