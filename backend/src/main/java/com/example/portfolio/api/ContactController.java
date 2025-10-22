package com.example.portfolio.api;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:5173", "http://127.0.0.1:5173"}, allowCredentials = "false")
public class ContactController {

    private final List<ContactMessage> store = new ArrayList<>();

    @PostMapping("/contact")
    public ResponseEntity<?> contact(@RequestBody @Valid ContactMessage message) {
        message.setReceivedAt(Instant.now().toString());
        store.add(message);
        System.out.println("Contact received: " + message);
        return ResponseEntity.ok().body(new ApiMessage("ok", "Thanks! I will get back soon."));
    }

    @GetMapping("/skills")
    public List<Skill> skills() {
        return List.of(
                new Skill("Spring Boot", "2+ years building REST APIs"),
                new Skill("Java", "Core + Collections + Concurrency"),
                new Skill("React", "SPAs with hooks + state mgmt"),
                new Skill("TypeScript", "Typed React + tooling")
        );
    }

    public record ApiMessage(String status, String message) {}

    public static class ContactMessage {
        @NotBlank
        private String name;
        @Email @NotBlank
        private String email;
        @NotBlank
        private String message;
        private String receivedAt;

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
        public String getReceivedAt() { return receivedAt; }
        public void setReceivedAt(String receivedAt) { this.receivedAt = receivedAt; }

        @Override public String toString() {
            return "ContactMessage{" +
                    "name='" + name + '\'' +
                    ", email='" + email + '\'' +
                    ", message='" + message + '\'' +
                    ", receivedAt='" + receivedAt + '\'' +
                    '}';
        }
    }

    public record Skill(String name, String note) {}
}
