package com.examly.springapp.controller;

import com.examly.springapp.model.Content;
import com.examly.springapp.service.ContentService;
import com.examly.springapp.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/content")
@CrossOrigin(originPatterns = "*")
public class ContentController {
    
    @Autowired
    private ContentService contentService;
    
    @Autowired
    private NotificationService notificationService;
    
    @GetMapping("/all")
    public ResponseEntity<List<Content>> getAllContent() {
        List<Content> content = contentService.getAllContent();
        return ResponseEntity.ok(content);
    }
    
    @PostMapping("/add")
    public ResponseEntity<Content> addContent(@RequestBody Content content) {
        System.out.println("Received content: " + content);
        Content savedContent = contentService.addContent(content);
        
        // Create notification
        notificationService.createNotification(
            "New content '" + savedContent.getTitle() + "' has been submitted for review",
            "info",
            1L // Admin user ID
        );
        
        return ResponseEntity.ok(savedContent);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteContent(@PathVariable Long id) {
        contentService.deleteContent(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<Content> updateContent(@PathVariable Long id, @RequestBody Content content) {
        Content updated = contentService.updateContent(id, content);
        return ResponseEntity.ok(updated);
    }
    
    @GetMapping("/paginated")
    public ResponseEntity<Page<Content>> getContentPaginated(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String status) {
        
        Sort sort = sortDir.equalsIgnoreCase("desc") ? 
            Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        
        Page<Content> content = contentService.getContentPaginated(pageable, type, status);
        return ResponseEntity.ok(content);
    }
}