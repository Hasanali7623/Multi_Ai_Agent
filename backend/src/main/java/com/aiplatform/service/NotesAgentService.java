package com.aiplatform.service;

import com.aiplatform.dto.NoteRequest;
import com.aiplatform.dto.NoteResponse;
import com.aiplatform.entity.User;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

public interface NotesAgentService {
    NoteResponse handleNotes(NoteRequest request, User user);
    NoteResponse handleNotesUpload(MultipartFile file, User user);
    List<NoteResponse> getNotes(User user);
    void deleteNote(Long id, User user);
}
