package com.vendor_management.service;

import com.vendor_management.entity.Contract;
import com.vendor_management.repository.ContractRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ContractService {

    @Autowired
    private ContractRepository contractRepository;

    // Create or Update Contract
    public Contract saveContract(Contract contract) {
        return contractRepository.save(contract);
    }

    // ✅ Get all contracts with search functionality
    public List<Contract> getAllContracts(String search) {
        List<Contract> allContracts = contractRepository.findAll();

        if (search != null && !search.isBlank()) {
            String lowerCaseSearch = search.toLowerCase();
            return allContracts.stream()
                    .filter(c -> String.valueOf(c.getContractId()).toLowerCase().contains(lowerCaseSearch) ||
                                 (c.getVendor() != null && c.getVendor().getName().toLowerCase().contains(lowerCaseSearch)))
                    .collect(Collectors.toList());
        }

        return allContracts;
    }

    // Get contract by ID
    public Optional<Contract> getContractById(Long id) {
        return contractRepository.findById(id);
    }

    // Delete contract by ID (transactional and preserves original exception as cause)
    @Transactional
    public void deleteContract(Long id) {
        if (!contractRepository.existsById(id)) {
            throw new RuntimeException("Contract not found with id " + id);
        }
        try {
            contractRepository.deleteById(id);
        } catch (Exception e) {
            throw new RuntimeException("Failed to delete contract with id " + id + ". Cause: " + e.getMessage(), e);
        }
    }
}