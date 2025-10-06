package com.vendor_management.controller;

import com.vendor_management.entity.Contract;
import com.vendor_management.service.ContractService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/contracts")
public class ContractController {

    @Autowired
    private ContractService contractService;

    // Create or Update Contract
    @PostMapping
    public ResponseEntity<Contract> createContract(@RequestBody Contract contract) {
        Contract savedContract = contractService.saveContract(contract);
        return ResponseEntity.ok(savedContract);
    }

    // ✅ Get all contracts with optional status and search filters
    @GetMapping
    public ResponseEntity<List<Contract>> getAllContracts(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String search
    ) {
        List<Contract> contracts = contractService.getAllContracts(search);

        if (status != null && !status.equalsIgnoreCase("All")) {
            contracts = contracts.stream()
                    .filter(c -> status.equalsIgnoreCase(c.getStatus()))
                    .collect(Collectors.toList());
        }

        return ResponseEntity.ok(contracts);
    }

    // Get contract by ID
    @GetMapping("/{id}")
    public ResponseEntity<Optional<Contract>> getContractById(@PathVariable Long id) {
        return ResponseEntity.ok(contractService.getContractById(id));
    }

    // Update contract by ID
    @PutMapping("/{id}")
    public ResponseEntity<Contract> updateContract(@PathVariable Long id, @RequestBody Contract contractDetails) {
        Optional<Contract> existingContractOpt = contractService.getContractById(id);

        if (existingContractOpt.isPresent()) {
            Contract existingContract = existingContractOpt.get();

            // Update fields
            existingContract.setStartDate(contractDetails.getStartDate());
            existingContract.setEndDate(contractDetails.getEndDate());
            existingContract.setTerms(contractDetails.getTerms());
            existingContract.setStatus(contractDetails.getStatus());
            existingContract.setVendor(contractDetails.getVendor());

            Contract updatedContract = contractService.saveContract(existingContract);
            return ResponseEntity.ok(updatedContract);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Delete contract by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteContract(@PathVariable Long id) {
        try {
            contractService.deleteContract(id);
            return ResponseEntity.ok("Contract deleted successfully");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                                 .body("Delete failed: " + e.getMessage());
        }
    }
}