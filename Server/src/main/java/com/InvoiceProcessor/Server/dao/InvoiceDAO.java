package com.InvoiceProcessor.Server.dao;

import com.InvoiceProcessor.Server.model.Invoice;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InvoiceDAO extends JpaRepository<Invoice, Long> {

}
