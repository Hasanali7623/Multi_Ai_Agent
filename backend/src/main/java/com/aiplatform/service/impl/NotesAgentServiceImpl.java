package com.aiplatform.service.impl;

import com.aiplatform.dto.NoteRequest;
import com.aiplatform.dto.NoteResponse;
import com.aiplatform.entity.Note;
import com.aiplatform.entity.User;
import com.aiplatform.repository.NoteRepository;
import com.aiplatform.service.GeminiService;
import com.aiplatform.service.NotesAgentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xwpf.extractor.XWPFWordExtractor;

import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NotesAgentServiceImpl implements NotesAgentService {

    private final GeminiService geminiService;
    private final NoteRepository noteRepository;

    @Override
    public NoteResponse handleNotes(NoteRequest request, User user) {
        String sysPrompt = "You are an expert Document Analysis AI. Your primary directive is to provide highly accurate, structured, and comprehensive summaries with zero hallucinations or factual errors.\n"
                + "Analyze the following document text. Ensure you capture the key themes, main arguments, important names, contact details, dates, and any action items accurately.\n"
                + "Present the summary clearly using Markdown formatting with sections, headings, and bullet points.\n\n"
                + "Document Name: " + (request.getTitle() != null ? request.getTitle() : "Untitled Note") + "\n\n"
                + "Document Text:\n" + request.getContent();
        
        String summary = geminiService.generateResponse(sysPrompt);

        Long savedId = null;
        LocalDateTime savedAt = LocalDateTime.now();

        try {
            Note note = Note.builder()
                    .title(request.getTitle() != null ? request.getTitle() : "Untitled Note")
                    .content(request.getContent())
                    .summary(summary)
                    .user(user)
                    .build();
            note = noteRepository.save(note);
            savedId = note.getId();
            savedAt = note.getCreatedAt();
        } catch (Exception e) {
            System.err.println("Warning: Could not save note: " + e.getMessage());
        }

        return NoteResponse.builder()
                .id(savedId)
                .title(request.getTitle() != null ? request.getTitle() : "Untitled Note")
                .content(request.getContent())
                .summary(summary)
                .createdAt(savedAt)
                .build();
    }

    @Override
    public NoteResponse handleNotesUpload(MultipartFile file, User user) {
        String filename = file.getOriginalFilename();
        if (filename == null) {
            filename = "Uploaded Document";
        }

        String extractedText;
        try {
            extractedText = extractText(file);
        } catch (Exception e) {
            System.err.println("Failed to extract text from file: " + e.getMessage());
            throw new IllegalArgumentException("Could not read text content from " + filename + ". Make sure the file is not corrupted.");
        }

        if (extractedText == null || extractedText.trim().isEmpty()) {
            throw new IllegalArgumentException("The uploaded document appears to be empty or contains no readable text.");
        }

        // Generate highly accurate AI summary
        String sysPrompt = "You are an expert Document Analysis AI. Your primary directive is to provide highly accurate, structured, and comprehensive summaries with zero hallucinations or factual errors.\n"
                + "Analyze the following document text. Ensure you capture the key themes, main arguments, important names, contact details, dates, and any action items accurately.\n"
                + "Present the summary clearly using Markdown formatting with sections, headings, and bullet points.\n\n"
                + "Document Name: " + filename + "\n\n"
                + "Document Text:\n" + extractedText.trim();

        String summary = geminiService.generateResponse(sysPrompt);

        Long savedId = null;
        LocalDateTime savedAt = LocalDateTime.now();

        try {
            Note note = Note.builder()
                    .title(filename)
                    .content(extractedText)
                    .summary(summary)
                    .user(user)
                    .build();
            note = noteRepository.save(note);
            savedId = note.getId();
            savedAt = note.getCreatedAt();
        } catch (Exception e) {
            System.err.println("Warning: Could not save note: " + e.getMessage());
        }

        return NoteResponse.builder()
                .id(savedId)
                .title(filename)
                .content(extractedText)
                .summary(summary)
                .createdAt(savedAt)
                .build();
    }

    private String extractText(MultipartFile file) throws Exception {
        String filename = file.getOriginalFilename();
        if (filename == null) {
            return new String(file.getBytes(), StandardCharsets.UTF_8);
        }

        String lowerName = filename.toLowerCase();
        try (InputStream is = file.getInputStream()) {
            if (lowerName.endsWith(".pdf")) {
                try (PDDocument doc = PDDocument.load(is)) {
                    PDFTextStripper stripper = new PDFTextStripper();
                    return stripper.getText(doc);
                }
            } else if (lowerName.endsWith(".docx")) {
                try (XWPFDocument doc = new XWPFDocument(is)) {
                    XWPFWordExtractor extractor = new XWPFWordExtractor(doc);
                    return extractor.getText();
                }
            } else {
                return new String(file.getBytes(), StandardCharsets.UTF_8);
            }
        }
    }

    @Override
    public List<NoteResponse> getNotes(User user) {
        List<Note> notes = noteRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
        return notes.stream()
                .map(note -> NoteResponse.builder()
                        .id(note.getId())
                        .title(note.getTitle())
                        .content(note.getContent())
                        .summary(note.getSummary())
                        .createdAt(note.getCreatedAt())
                        .build())
                .collect(Collectors.toList());
    }

    @Override
    public void deleteNote(Long id, User user) {
        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Note not found with id: " + id));
        if (!note.getUser().getId().equals(user.getId())) {
            throw new SecurityException("You do not have permission to delete this note");
        }
        noteRepository.delete(note);
    }
}
