package com.vendor_management.service;

import com.vendor_management.entity.Vendor;
import com.vendor_management.repository.VendorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class VendorService {

    @Autowired
    private VendorRepository vendorRepository;

    // Create or Update Vendor
    public Vendor saveVendor(Vendor vendor) {
        return vendorRepository.save(vendor);
    }

    // ✅ Get all vendors with search functionality
    public List<Vendor> getAllVendors(String search) {
        List<Vendor> allVendors = vendorRepository.findAll();

        if (search != null && !search.isBlank()) {
            String lowerCaseSearch = search.toLowerCase();
            return allVendors.stream()
                    .filter(v -> String.valueOf(v.getVendorId()).toLowerCase().contains(lowerCaseSearch) ||
                                 v.getName().toLowerCase().contains(lowerCaseSearch) ||
                                 v.getContactPerson().toLowerCase().contains(lowerCaseSearch))
                    .collect(Collectors.toList());
        }

        return allVendors;
    }

    // Get vendor by id
    public Optional<Vendor> getVendorById(Long id) {
        return vendorRepository.findById(id);
    }

    // Delete vendor
    public void deleteVendor(Long id) {
        vendorRepository.deleteById(id);
    }
}