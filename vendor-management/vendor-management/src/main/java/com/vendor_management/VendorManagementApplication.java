package com.vendor_management;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients; // <-- New Import!

@SpringBootApplication
@EnableFeignClients // <-- Feign is now enabled!
public class VendorManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(VendorManagementApplication.class, args);
    }
}