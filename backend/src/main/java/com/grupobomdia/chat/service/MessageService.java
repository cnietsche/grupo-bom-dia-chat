package com.grupobomdia.chat.service;

import com.grupobomdia.chat.dto.MessageResponse;
import com.grupobomdia.chat.model.Message;
import com.grupobomdia.chat.repository.MessageRepository;
import java.time.Instant;
import java.util.List;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class MessageService {

    private final MessageRepository messageRepository;
    private final SimpMessagingTemplate messagingTemplate;

    public MessageService(MessageRepository messageRepository, SimpMessagingTemplate messagingTemplate) {
        this.messageRepository = messageRepository;
        this.messagingTemplate = messagingTemplate;
    }

    @Transactional(readOnly = true)
    public List<MessageResponse> findAll() {
        return messageRepository.findAllByOrderByCreatedAtAsc()
                .stream()
                .map(MessageResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<MessageResponse> findAfter(Instant after) {
        return messageRepository.findByCreatedAtAfterOrderByCreatedAtAsc(after)
                .stream()
                .map(MessageResponse::from)
                .toList();
    }

    @Transactional
    public MessageResponse create(String userName, String messageText) {
        Message message = messageRepository.save(new Message(userName, messageText));
        MessageResponse response = MessageResponse.from(message);
        messagingTemplate.convertAndSend("/topic/messages", response);
        return response;
    }
}
