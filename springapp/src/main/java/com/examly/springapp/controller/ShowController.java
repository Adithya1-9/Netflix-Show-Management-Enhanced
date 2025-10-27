package com.examly.springapp.controller;

import com.examly.springapp.model.Show;
import com.examly.springapp.service.ShowService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shows")
@CrossOrigin(originPatterns = "*")
public class ShowController {
    
    @Autowired
    private ShowService showService;
    
    @PostMapping("/addShow")
    public ResponseEntity<Show> addShow(@RequestBody Show show) {
        // Input validation
        if (show.getTitle() == null || show.getTitle().trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        if (show.getGenre() == null || show.getGenre().trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        
        System.out.println("Received show: " + show);
        Show savedShow = showService.addShow(show);
        System.out.println("Saved show with ID: " + savedShow.getId());
        return ResponseEntity.ok(savedShow);
    }
    
    @GetMapping("/allShows")
    public ResponseEntity<List<Show>> getAllShows() {
        List<Show> shows = showService.getAllShows();
        return ResponseEntity.ok(shows);
    }
    
    @GetMapping("/paginated")
    public ResponseEntity<Page<Show>> getShowsPaginated(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir,
            @RequestParam(required = false) String genre,
            @RequestParam(required = false) String title) {
        
        System.out.println("Paginated request - page: " + page + ", size: " + size + ", sortBy: " + sortBy + ", genre: " + genre + ", title: " + title);
        
        Sort sort = sortDir.equalsIgnoreCase("desc") ? 
            Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        
        Page<Show> shows = showService.getShowsPaginated(pageable, genre, title);
        System.out.println("Found " + shows.getTotalElements() + " shows, returning " + shows.getContent().size() + " items");
        return ResponseEntity.ok(shows);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteShow(@PathVariable Long id) {
        showService.deleteShow(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<Show> updateShow(@PathVariable Long id, @RequestBody Show show) {
        Show updated = showService.updateShow(id, show);
        return ResponseEntity.ok(updated);
    }
    
    @GetMapping("/debug")
    public ResponseEntity<String> debug() {
        List<Show> allShows = showService.getAllShows();
        return ResponseEntity.ok("Total shows in database: " + allShows.size() + ". Shows: " + allShows);
    }
}