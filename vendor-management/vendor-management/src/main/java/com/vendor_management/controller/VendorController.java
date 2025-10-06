package com.vendor_management.controller;

import com.vendor_management.entity.Vendor;
import com.vendor_management.service.VendorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/vendors")
@CrossOrigin(origins = "*")
public class VendorController {

    @Autowired
    private VendorService vendorService;

    // ✅ Create Vendor with validation
    @PostMapping
    public ResponseEntity<?> createVendor(@RequestBody Vendor vendor) {
        try {
            if (vendor.getName() == null || vendor.getName().trim().isEmpty() ||
                vendor.getCategory() == null || vendor.getCategory().trim().isEmpty()) {
                return ResponseEntity
                        .status(HttpStatus.BAD_REQUEST)
                        .body("Name and Category are required fields");
            }

            vendor.setName(vendor.getName().trim());
            vendor.setCategory(vendor.getCategory().trim());
            if (vendor.getStatus() == null || vendor.getStatus().trim().isEmpty()) {
                vendor.setStatus("ACTIVE");
            }

            Vendor savedVendor = vendorService.saveVendor(vendor);
            return ResponseEntity.ok(savedVendor);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Server error: " + e.getMessage());
        }
    }

    // ✅ Get all vendors with optional status and search filters
    @GetMapping
    public ResponseEntity<List<Vendor>> getAllVendors(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String search
    ) {
        List<Vendor> vendors = vendorService.getAllVendors(search);

        if (status != null && !status.equalsIgnoreCase("All")) {
            vendors = vendors.stream()
                    .filter(v -> status.equalsIgnoreCase(v.getStatus()))
                    .collect(Collectors.toList());
        }

        return ResponseEntity.ok(vendors);
    }

    // ✅ Get vendor by ID
    @GetMapping("/{id}")
    public ResponseEntity<Optional<Vendor>> getVendorById(@PathVariable Long id) {
        return ResponseEntity.ok(vendorService.getVendorById(id));
    }

    // ✅ Update vendor with safe field updates
    @PutMapping("/{id}")
    public ResponseEntity<?> updateVendor(@PathVariable Long id, @RequestBody Vendor vendor) {
        try {
            return vendorService.getVendorById(id)
                    .map(existingVendor -> {
                        if (vendor.getName() != null && vendor.getName().trim().isEmpty()) {
                            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Name cannot be empty");
                        }
                        if (vendor.getCategory() != null && vendor.getCategory().trim().isEmpty()) {
                            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Category cannot be empty");
                        }

                        if (vendor.getName() != null) existingVendor.setName(vendor.getName().trim());
                        if (vendor.getCategory() != null) existingVendor.setCategory(vendor.getCategory().trim());
                        if (vendor.getContactPerson() != null) existingVendor.setContactPerson(vendor.getContactPerson());
                        if (vendor.getPhone() != null) existingVendor.setPhone(vendor.getPhone());
                        if (vendor.getEmail() != null) existingVendor.setEmail(vendor.getEmail());
                        if (vendor.getAddress() != null) existingVendor.setAddress(vendor.getAddress());
                        if (vendor.getStatus() != null) existingVendor.setStatus(vendor.getStatus());

                        Vendor updated = vendorService.saveVendor(existingVendor);
                        return ResponseEntity.ok(updated);
                    })
                    .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).body("Vendor not found"));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Server error: " + e.getMessage());
        }
    }

    // ✅ Delete vendor
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteVendor(@PathVariable Long id) {
        try {
            vendorService.deleteVendor(id);
            return ResponseEntity.ok("Vendor deleted successfully");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error deleting vendor: " + e.getMessage());
        }
    }
}