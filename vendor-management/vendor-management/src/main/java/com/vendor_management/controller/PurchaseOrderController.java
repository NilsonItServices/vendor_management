package com.vendor_management.controller;

import com.vendor_management.entity.PurchaseOrder;
import com.vendor_management.service.PurchaseOrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/purchase-orders")
@CrossOrigin(origins = "*")
public class PurchaseOrderController {

    @Autowired
    private PurchaseOrderService purchaseOrderService;

    // ---------------- CREATE ----------------
    @PostMapping
    public ResponseEntity<?> createPurchaseOrder(@RequestBody PurchaseOrder po) {
        try {
            // ✅ CRITICAL FIX: Automatically generate invoiceId on creation if not provided
            if (po.getInvoiceId() == null || po.getInvoiceId().isBlank()) {
                // A simple placeholder to show it's tied to the PO
                po.setInvoiceId("PO-INV-" + po.getPoId()); 
            }
            PurchaseOrder saved = purchaseOrderService.savePurchaseOrder(po);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "Error saving purchase order. Check data format.", "error", stackTrace(e)));
        }
    }

    // ---------------- UPDATE ----------------
    @PutMapping("/{id}")
    public ResponseEntity<?> updatePurchaseOrder(@PathVariable Long id, @RequestBody PurchaseOrder poDetails) {
        try {
            Optional<PurchaseOrder> existingPoOpt = purchaseOrderService.getPurchaseOrderById(id);
            if (existingPoOpt.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Purchase Order not found"));
            }

            PurchaseOrder existingPo = existingPoOpt.get();

            // ✅ CRITICAL FIX: Update receivedAt when status is set to "RECEIVED"
            if ("RECEIVED".equals(poDetails.getStatus()) && !"RECEIVED".equals(existingPo.getStatus())) {
                existingPo.setReceivedAt(LocalDateTime.now());
            }

            // Update fields from the request body
            if (poDetails.getVendor() != null) existingPo.setVendor(poDetails.getVendor());
            if (poDetails.getContract() != null) existingPo.setContract(poDetails.getContract());
            if (poDetails.getItem() != null) existingPo.setItem(poDetails.getItem());
            if (poDetails.getQuantity() != 0) existingPo.setQuantity(poDetails.getQuantity());
            if (poDetails.getPrice() != 0.0) existingPo.setPrice(poDetails.getPrice());
            if (poDetails.getTotal() != null) existingPo.setTotal(poDetails.getTotal());
            if (poDetails.getStatus() != null) existingPo.setStatus(poDetails.getStatus());
            if (poDetails.getExpectedDelivery() != null) existingPo.setExpectedDelivery(poDetails.getExpectedDelivery());

            // ✅ New fields for Point 3: Invoice and Payment Tracking
            if (poDetails.getInvoiceId() != null) existingPo.setInvoiceId(poDetails.getInvoiceId());
            if (poDetails.getPaymentStatus() != null) existingPo.setPaymentStatus(poDetails.getPaymentStatus());

            PurchaseOrder updatedPo = purchaseOrderService.savePurchaseOrder(existingPo);
            return ResponseEntity.ok(updatedPo);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "Error updating purchase order. Check data format.", "error", stackTrace(e)));
        }
    }

    // ---------------- GET ALL ----------------
    @GetMapping
    public ResponseEntity<List<PurchaseOrder>> getAllPurchaseOrders(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status
    ) {
        List<PurchaseOrder> purchaseOrders = purchaseOrderService.getAllPurchaseOrders(search);

        if (status != null && !status.equalsIgnoreCase("All")) {
            purchaseOrders = purchaseOrders.stream()
                    .filter(po -> status.equalsIgnoreCase(po.getStatus()))
                    .collect(Collectors.toList());
        }

        return ResponseEntity.ok(purchaseOrders);
    }

    // ---------------- GET BY ID ----------------
    @GetMapping("/{id}")
    public ResponseEntity<?> getPurchaseOrderById(@PathVariable Long id) {
        try {
            Optional<PurchaseOrder> opt = purchaseOrderService.getPurchaseOrderById(id);
            if (opt.isPresent()) return ResponseEntity.ok(opt.get());
            else return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Purchase Order not found"));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", "Error fetching purchase order", "error", stackTrace(e)));
        }
    }

    // ---------------- DELETE ----------------
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePurchaseOrder(@PathVariable Long id) {
        try {
            purchaseOrderService.deletePurchaseOrder(id);
            return ResponseEntity.ok(Map.of("message", "Purchase Order deleted successfully"));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", "Error deleting purchase order", "error", stackTrace(e)));
        }
    }

    // New endpoint to get the on-time delivery rate
    @GetMapping("/metrics/on-time-delivery")
    public ResponseEntity<Map<String, Double>> getOnTimeDeliveryRate() {
        double rate = purchaseOrderService.getOnTimeDeliveryRate();
        return ResponseEntity.ok(Map.of("onTimeDeliveryRate", rate));
    }

    // ---------- helpers ----------
    private static String stackTrace(Throwable t) {
        StringWriter sw = new StringWriter();
        t.printStackTrace(new PrintWriter(sw));
        return sw.toString();
    }
}