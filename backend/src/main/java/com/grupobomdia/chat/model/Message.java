package com.grupobomdia.chat.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "MESSAGE")
public class Message {

    @Id
    private UUID id;

    @Column(nullable = false)
    private String userName;

    @Lob
    @Column(nullable = false)
    private String message;

    @Column(nullable = false)
    private Instant createdAt;

    protected Message() {
    }

    public Message(String userName, String message) {
        this.id = UUID.randomUUID();
        this.userName = userName;
        this.message = message;
        this.createdAt = Instant.now();
    }

    public UUID getId() {
        return id;
    }

    public String getUserName() {
        return userName;
    }

    public String getMessage() {
        return message;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
