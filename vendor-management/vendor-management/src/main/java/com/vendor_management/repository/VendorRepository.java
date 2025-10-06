package com.vendor_management.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.vendor_management.entity.Vendor;

@Repository
public interface VendorRepository extends JpaRepository<Vendor, Long> {
    // You can add custom query methods later if needed
}
