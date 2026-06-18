package com.grupobomdia.chat.dto;

import com.grupobomdia.chat.model.Message;
import java.time.Instant;
import java.util.UUID;

public record MessageResponse(UUID id, String userName, String message, Instant createdAt) {

    public static MessageResponse from(Message message) {
        return new MessageResponse(
                message.getId(),
                message.getUserName(),
                message.getMessage(),
                message.getCreatedAt()
        );
    }
}
