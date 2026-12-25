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
                // Laptop (3)
                createProduct("AeroBook Pro 14", "NovaTech", "14-inch matte OLED ultrabook with M-series silicon, 16GB RAM, and 512GB NVMe SSD.", new BigDecimal("1299.00"), "Laptop", 14, true, "laptop", "#18181b", "#e4e4e7"),
                createProduct("ThinkFrame Carbon", "Vektor", "Featherweight 1.05kg carbon-fiber workstation built for travel and all-day battery.", new BigDecimal("1499.00"), "Laptop", 8, true, "laptop", "#27272a", "#d4d4d8"),
                createProduct("StudioDeck 16", "Lumen", "Color-calibrated 16-inch creator laptop with dedicated GPU and dual Thunderbolt 4.", new BigDecimal("1849.00"), "Laptop", 0, false, "laptop", "#3f3f46", "#f4f4f5"),

                // Headphone (3)
                createProduct("Studio Reference M1", "AcousticLab", "Closed-back wireless headphones with adaptive ANC and 45-hour battery life.", new BigDecimal("329.00"), "Headphone", 22, true, "headphone", "#18181b", "#d4d4d8"),
                createProduct("AirTone Buds Pro", "SonicWave", "Compact matte-finish wireless earbuds with spatial audio and Qi2 charging case.", new BigDecimal("179.00"), "Headphone", 36, true, "earbuds", "#27272a", "#e4e4e7"),
                createProduct("Klang Open-Back 700", "Helios", "Planar magnetic reference headphones tuned for studio monitoring and vinyl listening.", new BigDecimal("449.00"), "Headphone", 6, true, "headphone", "#52525b", "#e4e4e7"),

                // Mobile (3)
                createProduct("PixelEdge X1", "VeloMobile", "6.4-inch 120Hz LTPO display, titanium rail, and 50MP main optical sensor.", new BigDecimal("899.00"), "Mobile", 19, true, "phone", "#18181b", "#d4d4d8"),
                createProduct("PurePhone Mini", "NordicTech", "One-handed 5.9-inch flagship with clean OS, frosted glass back, and fast charging.", new BigDecimal("699.00"), "Mobile", 11, true, "phone", "#334155", "#e2e8f0"),
                createProduct("FoldCore Duo", "VeloMobile", "Ultra-thin foldable smartphone with dual AMOLED panels and stylus support.", new BigDecimal("1399.00"), "Mobile", 0, false, "phone", "#27272a", "#f4f4f5"),

                // Electronics (3)
                createProduct("MechKey 75% Aluminum", "KeyCraft", "CNC-machined aluminum wireless mechanical keyboard with gasket mount.", new BigDecimal("169.00"), "Electronics", 24, true, "keyboard", "#18181b", "#d4d4d8"),
                createProduct("ChronoFit Titanium", "PulseGear", "Sapphire-glass GPS smartwatch with 14-day battery and optical heart sensor.", new BigDecimal("279.00"), "Electronics", 17, true, "watch", "#27272a", "#e4e4e7"),
                createProduct("Monolith Compact Cam", "Optix", "APS-C pocket digital camera with 28mm f/2.8 prime lens and film profiles.", new BigDecimal("949.00"), "Electronics", 5, true, "camera", "#18181b", "#e4e4e7"),

                // Toys (3)
                createProduct("Modular City Architect Set", "BrickCraft", "1,240-piece architectural building block kit for creative desk displays.", new BigDecimal("89.00"), "Toys", 30, true, "blocks", "#b45309", "#1e3a8a"),
                createProduct("BitBot Programmable Kit", "MakersPlay", "Hands-on STEM robotics kit with sensors, aluminum chassis, and block coding.", new BigDecimal("119.00"), "Toys", 16, true, "robot", "#0f766e", "#18181b"),
                createProduct("AeroMini Indoor Drone", "SkySpark", "Palm-sized brushless micro quadcopter with propeller guards and altitude hold.", new BigDecimal("74.00"), "Toys", 21, true, "drone", "#27272a", "#52525b"),

                // Fashion (3)
                createProduct("Technical Shell Jacket", "NorthThread", "3-layer breathable waterproof outer shell with taped seams and storm hood.", new BigDecimal("195.00"), "Fashion", 25, true, "jacket", "#18181b", "#3f3f46"),
                createProduct("Court Low Leather Sneaker", "Atelier", "Full-grain Italian calfskin low-top sneakers with stitched Margom cupsole.", new BigDecimal("165.00"), "Fashion", 18, true, "sneaker", "#e4e4e7", "#27272a"),
                createProduct("Everyday Canvas Tote", "Kanso", "Heavyweight 18oz waxed Japanese canvas carryall with padded 16-inch laptop sleeve.", new BigDecimal("95.00"), "Fashion", 40, true, "bag", "#44403c", "#d6d3d1")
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
            String shape,
            String primary,
            String secondary
    ) {
        String artwork = renderShape(shape, primary, secondary);
        String svg = "<svg xmlns='http://www.w3.org/2000/svg' width='640' height='480' viewBox='0 0 640 480'>"
                + "<rect width='640' height='480' fill='#f4f4f5'/>"
                + "<ellipse cx='320' cy='388' rx='150' ry='18' fill='#e4e4e7'/>"
                + artwork
                + "</svg>";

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

    private String renderShape(String shape, String primary, String secondary) {
        return switch (shape) {
            case "laptop" -> "<rect x='170' y='130' width='300' height='190' rx='14' fill='" + primary + "'/>"
                    + "<rect x='184' y='144' width='272' height='162' rx='6' fill='" + secondary + "'/>"
                    + "<path d='M130 330 h380 l-18 24 H148 z' fill='" + primary + "'/>"
                    + "<rect x='285' y='336' width='70' height='5' rx='2.5' fill='#71717a'/>";
            case "headphone" -> "<path d='M215 265 v-40 a105 105 0 0 1 210 0 v40' fill='none' stroke='" + primary + "' stroke-width='20' stroke-linecap='round'/>"
                    + "<rect x='188' y='245' width='48' height='98' rx='22' fill='" + primary + "'/>"
                    + "<rect x='404' y='245' width='48' height='98' rx='22' fill='" + primary + "'/>"
                    + "<rect x='228' y='258' width='14' height='72' rx='7' fill='" + secondary + "'/>"
                    + "<rect x='398' y='258' width='14' height='72' rx='7' fill='" + secondary + "'/>";
            case "earbuds" -> "<rect x='230' y='170' width='180' height='160' rx='46' fill='" + primary + "'/>"
                    + "<line x1='230' y1='225' x2='410' y2='225' stroke='" + secondary + "' stroke-width='4'/>"
                    + "<circle cx='320' cy='260' r='6' fill='#22c55e'/>";
            case "phone" -> "<rect x='245' y='105' width='150' height='270' rx='26' fill='" + primary + "'/>"
                    + "<rect x='255' y='117' width='130' height='246' rx='18' fill='" + secondary + "'/>"
                    + "<rect x='295' y='128' width='50' height='10' rx='5' fill='" + primary + "'/>";
            case "keyboard" -> "<rect x='145' y='185' width='350' height='135' rx='16' fill='" + primary + "'/>"
                    + "<rect x='165' y='203' width='310' height='22' rx='4' fill='" + secondary + "'/>"
                    + "<rect x='165' y='233' width='310' height='22' rx='4' fill='" + secondary + "'/>"
                    + "<rect x='165' y='263' width='220' height='22' rx='4' fill='" + secondary + "'/>"
                    + "<rect x='395' y='263' width='80' height='22' rx='4' fill='#71717a'/>";
            case "watch" -> "<rect x='285' y='105' width='70' height='270' rx='18' fill='" + secondary + "'/>"
                    + "<rect x='252' y='168' width='136' height='144' rx='30' fill='" + primary + "'/>"
                    + "<circle cx='320' cy='240' r='44' fill='none' stroke='#a1a1aa' stroke-width='3'/>"
                    + "<line x1='320' y1='240' x2='320' y2='212' stroke='#ffffff' stroke-width='3.5' stroke-linecap='round'/>"
                    + "<line x1='320' y1='240' x2='342' y2='248' stroke='#ffffff' stroke-width='3' stroke-linecap='round'/>";
            case "camera" -> "<rect x='175' y='158' width='290' height='185' rx='22' fill='" + primary + "'/>"
                    + "<rect x='220' y='136' width='90' height='26' rx='6' fill='" + primary + "'/>"
                    + "<circle cx='320' cy='252' r='62' fill='" + secondary + "'/>"
                    + "<circle cx='320' cy='252' r='42' fill='#18181b'/>"
                    + "<circle cx='306' cy='238' r='10' fill='rgba(255,255,255,0.28)'/>";
            case "blocks" -> "<rect x='185' y='240' width='130' height='95' rx='8' fill='" + primary + "'/>"
                    + "<rect x='325' y='240' width='130' height='95' rx='8' fill='" + secondary + "'/>"
                    + "<rect x='255' y='145' width='130' height='95' rx='8' fill='#27272a'/>"
                    + "<rect x='275' y='130' width='32' height='15' rx='3' fill='#27272a'/>"
                    + "<rect x='333' y='130' width='32' height='15' rx='3' fill='#27272a'/>";
            case "robot" -> "<rect x='250' y='125' width='140' height='95' rx='18' fill='" + secondary + "'/>"
                    + "<circle cx='292' cy='172' r='12' fill='" + primary + "'/>"
                    + "<circle cx='348' cy='172' r='12' fill='" + primary + "'/>"
                    + "<rect x='232' y='232' width='176' height='110' rx='20' fill='" + primary + "'/>"
                    + "<rect x='275' y='262' width='90' height='44' rx='8' fill='rgba(255,255,255,0.18)'/>";
            case "drone" -> "<line x1='210' y1='175' x2='430' y2='305' stroke='" + primary + "' stroke-width='14' stroke-linecap='round'/>"
                    + "<line x1='430' y1='175' x2='210' y2='305' stroke='" + primary + "' stroke-width='14' stroke-linecap='round'/>"
                    + "<rect x='280' y='210' width='80' height='60' rx='16' fill='" + primary + "'/>"
                    + "<circle cx='205' cy='172' r='36' fill='none' stroke='" + secondary + "' stroke-width='6'/>"
                    + "<circle cx='435' cy='172' r='36' fill='none' stroke='" + secondary + "' stroke-width='6'/>"
                    + "<circle cx='205' cy='308' r='36' fill='none' stroke='" + secondary + "' stroke-width='6'/>"
                    + "<circle cx='435' cy='308' r='36' fill='none' stroke='" + secondary + "' stroke-width='6'/>";
            case "jacket" -> "<path d='M255 130 l65 24 l65 -24 l55 48 l-24 68 l-30 -16 v125 H254 V230 l-30 16 l-24 -68 z' fill='" + primary + "'/>"
                    + "<line x1='320' y1='154' x2='320' y2='355' stroke='" + secondary + "' stroke-width='4'/>";
            case "sneaker" -> "<path d='M165 285 c45 0 75 -55 115 -80 l45 30 c35 20 85 18 135 28 c18 4 24 22 20 42 H165 z' fill='" + primary + "' stroke='" + secondary + "' stroke-width='4'/>"
                    + "<rect x='162' y='305' width='320' height='26' rx='10' fill='" + secondary + "'/>";
            default -> "<path d='M265 170 a55 55 0 0 1 110 0' fill='none' stroke='" + primary + "' stroke-width='12'/>"
                    + "<rect x='220' y='170' width='200' height='175' rx='14' fill='" + primary + "'/>"
                    + "<rect x='245' y='215' width='150' height='6' rx='3' fill='" + secondary + "'/>";
        };
    }
}
