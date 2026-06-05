package com.aiplatform.controller;

import com.aiplatform.dto.NoteRequest;
import com.aiplatform.dto.NoteResponse;
import com.aiplatform.entity.User;
import com.aiplatform.service.NotesAgentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/agents")
@RequiredArgsConstructor
public class NotesAgentController {

    private final NotesAgentService notesAgentService;

    @PostMapping("/notes")
    public ResponseEntity<NoteResponse> notes(@Valid @RequestBody NoteRequest request, @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(notesAgentService.handleNotes(request, user));
    }

    @PostMapping(value = "/notes/upload", consumes = org.springframework.http.MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<NoteResponse> uploadNote(
            @RequestParam("file") org.springframework.web.multipart.MultipartFile file,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(notesAgentService.handleNotesUpload(file, user));
    }

    @GetMapping("/notes")
    public ResponseEntity<List<NoteResponse>> getNotes(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(notesAgentService.getNotes(user));
    }

    @DeleteMapping("/notes/{id}")
    public ResponseEntity<Void> deleteNote(@PathVariable Long id, @AuthenticationPrincipal User user) {
        notesAgentService.deleteNote(id, user);
        return ResponseEntity.noContent().build();
    }
}
