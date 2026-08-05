package com.pagepulse.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.servers.Server;
import io.swagger.v3.oas.models.tags.Tag;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI pagePulseOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("📡 Page Pulse API")
                        .description("""
                                ## Website Health Auditor
                                
                                Page Pulse fetches any public URL and returns a structured
                                health report covering:
                                
                                - ✅ HTTP status code
                                - ⚡ Response time (ms)
                                - 🏷️ Page title & meta description
                                - 📋 H1 tag count
                                - 🖼️ Images missing alt text
                                - 📝 Approximate word count
                                
                                Built for the **Digital Heroes Training Task**.
                                """)
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("Digital Heroes")
                                .url("https://digitalheroesco.com")
                                .email("hello@digitalheroesco.com"))
                        .license(new License()
                                .name("MIT")
                                .url("https://opensource.org/licenses/MIT")))
                .servers(List.of(
                        new Server()
                                .url("http://localhost:8080")
                                .description("Local Development Server")
                ))
                .tags(List.of(
                        new Tag()
                                .name("Audit")
                                .description("Website auditing operations"),
                        new Tag()
                                .name("Health")
                                .description("API health check")
                ));
    }
}
