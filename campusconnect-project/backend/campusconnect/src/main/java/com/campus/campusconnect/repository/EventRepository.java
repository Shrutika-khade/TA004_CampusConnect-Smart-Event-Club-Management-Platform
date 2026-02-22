package com.campus.campusconnect.repository;

import com.campus.campusconnect.model.Event;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EventRepository extends JpaRepository<Event, Long> {
}