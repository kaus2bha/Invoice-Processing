package com.InvoiceProcessor.Server.services;

import com.InvoiceProcessor.Server.model.Invoice;

import java.util.List;

public interface InvoiceService {

    public Invoice addInvoice(Invoice invoice);

    public List<Invoice> getInvoices();

    Invoice deleteInvoice(Long id);
}
