package com.vendor_management.service;

import com.vendor_management.entity.PurchaseOrder;
import com.vendor_management.repository.PurchaseOrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class PurchaseOrderService {

    @Autowired
    private PurchaseOrderRepository purchaseOrderRepository;

    // Create or Update PO
    public PurchaseOrder savePurchaseOrder(PurchaseOrder po) {
        return purchaseOrderRepository.save(po);
    }

    // Get all POs with search functionality
    public List<PurchaseOrder> getAllPurchaseOrders(String search) {
        List<PurchaseOrder> allPurchaseOrders = purchaseOrderRepository.findAll();

        if (search != null && !search.isBlank()) {
            String lowerCaseSearch = search.toLowerCase();
            return allPurchaseOrders.stream()
                    .filter(po -> String.valueOf(po.getPoId()).toLowerCase().contains(lowerCaseSearch) ||
                                 po.getItem().toLowerCase().contains(lowerCaseSearch) ||
                                 (po.getVendor() != null && po.getVendor().getName().toLowerCase().contains(lowerCaseSearch)))
                    .collect(Collectors.toList());
        }

        return allPurchaseOrders;
    }

    // Get PO by ID
    public Optional<PurchaseOrder> getPurchaseOrderById(Long id) {
        return purchaseOrderRepository.findById(id);
    }

    // Delete PO
    public void deletePurchaseOrder(Long id) {
        purchaseOrderRepository.deleteById(id);
    }

    // Method to get on-time delivery rate
    public double getOnTimeDeliveryRate() {
        List<PurchaseOrder> allPOs = purchaseOrderRepository.findAll();
        if (allPOs.isEmpty()) {
            return 0.0;
        }

        long totalDelivered = allPOs.stream()
                .filter(po -> po.getReceivedAt() != null)
                .count();

        if (totalDelivered == 0) {
            return 0.0;
        }

        long onTimeCount = allPOs.stream()
                .filter(po -> po.getReceivedAt() != null)
                .filter(po -> !po.getReceivedAt().toLocalDate().isAfter(po.getExpectedDelivery()))
                .count();

        return (double) onTimeCount / totalDelivered * 100;
    }

    // ✅ New method to calculate cost variance
    public double calculateCostVariance() {
        List<PurchaseOrder> deliveredPOs = purchaseOrderRepository.findAll().stream()
                .filter(po -> po.getStatus().equalsIgnoreCase("RECEIVED"))
                .collect(Collectors.toList());
        
        if (deliveredPOs.isEmpty()) {
            return 0.0;
        }

        double totalVariance = deliveredPOs.stream()
            .mapToDouble(po -> {
                double quotedTotal = po.getQuantity() * po.getPrice();
                double actualTotal = po.getTotal() != null ? po.getTotal() : quotedTotal; // Use total field as actual cost
                return actualTotal - quotedTotal;
            })
            .sum();

        double totalQuotedCost = deliveredPOs.stream()
            .mapToDouble(po -> po.getQuantity() * po.getPrice())
            .sum();

        if (totalQuotedCost == 0) {
            return 0.0;
        }
        
        return (totalVariance / totalQuotedCost) * 100;
    }
}