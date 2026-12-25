package com.telusko.ecomproj.config;

import com.telusko.ecomproj.model.Product;
import com.telusko.ecomproj.repo.ProductRepo;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedProducts(ProductRepo repo) {
        return args -> {
            if (repo.count() > 0) {
                return;
            }

            List<Product> samples = List.of(
                createProduct("AeroBook Pro 14", "NovaTech", "Lightweight 14-inch ultrabook with 16GB RAM and 512GB NVMe SSD.", new BigDecimal("1299.00"), "Laptop", 15, true, "#0f172a", "#6366f1", "LAPTOP"),
                createProduct("PulseSound ANC", "SonicWave", "Wireless noise-canceling headphones with 40-hour battery life.", new BigDecimal("249.00"), "Headphone", 28, true, "#1e1b4b", "#8b5cf6", "AUDIO"),
                createProduct("PixelEdge X1", "VeloMobile", "6.5-inch OLED 120Hz smartphone with pro-grade triple camera.", new BigDecimal("899.00"), "Mobile", 12, true, "#0f172a", "#10b981", "MOBILE"),
                createProduct("ChronoFit Watch", "PulseGear", "AMOLED fitness smartwatch with GPS and heart-rate tracking.", new BigDecimal("199.00"), "Electronics", 20, true, "#1e293b", "#0ea5e9", "WEARABLE"),
                createProduct("Urban Minimalist Jacket", "NorthThread", "Water-resistant everyday shell jacket in matte slate.", new BigDecimal("129.00"), "Fashion", 35, true, "#18181b", "#f59e0b", "FASHION"),
                createProduct("MechKey 75% Keyboard", "KeyCraft", "Hot-swappable wireless mechanical keyboard with aluminum frame.", new BigDecimal("149.00"), "Electronics", 0, false, "#0f172a", "#ef4444", "ACCESSORY")
            );

            repo.saveAll(samples);
        };
    }

    private Product createProduct(
            String name,
            String brand,
            String desc,
            BigDecimal price,
            String category,
            int stockQuantity,
            boolean available,
            String bgHex,
            String accentHex,
            String label
    ) {
        String svg = String.format(
            "<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'>"
                + "<defs><linearGradient id='g' x1='0%%' y1='0%%' x2='100%%' y2='100%%'>"
                + "<stop offset='0%%' stop-color='%s'/><stop offset='100%%' stop-color='%s'/>"
                + "</linearGradient></defs>"
                + "<rect width='600' height='400' fill='url(#g)'/>"
                + "<circle cx='490' cy='80' r='110' fill='rgba(255,255,255,0.08)'/>"
                + "<circle cx='100' cy='340' r='130' fill='rgba(255,255,255,0.06)'/>"
                + "<text x='50%%' y='46%%' dominant-baseline='middle' text-anchor='middle' "
                + "font-family='system-ui, -apple-system, sans-serif' font-size='20' font-weight='700' "
                + "letter-spacing='4' fill='rgba(255,255,255,0.75)'>%s</text>"
                + "<text x='50%%' y='58%%' dominant-baseline='middle' text-anchor='middle' "
                + "font-family='system-ui, -apple-system, sans-serif' font-size='32' font-weight='700' "
                + "fill='#ffffff'>%s</text>"
                + "</svg>",
            bgHex, accentHex, label, escapeXml(name)
        );

        Product product = new Product();
        product.setName(name);
        product.setBrand(brand);
        product.setDesc(desc);
        product.setPrice(price);
        product.setCategory(category);
        product.setReleaseDate(new Date());
        product.setAvailable(available);
        product.setStockQuantity(stockQuantity);
        product.setImageName(name.toLowerCase().replaceAll("[^a-z0-9]+", "-") + ".svg");
        product.setImageType("image/svg+xml");
        product.setImageData(svg.getBytes(StandardCharsets.UTF_8));
        return product;
    }

    private String escapeXml(String input) {
        return input.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;");
    }
}
