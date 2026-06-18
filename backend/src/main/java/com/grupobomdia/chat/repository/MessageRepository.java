package com.grupobomdia.chat.repository;

import com.grupobomdia.chat.model.Message;
import java.time.Instant;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MessageRepository extends JpaRepository<Message, UUID> {

    List<Message> findAllByOrderByCreatedAtAsc();

    List<Message> findByCreatedAtAfterOrderByCreatedAtAsc(Instant createdAt);
}
