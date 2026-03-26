package sg.edu.nus.restdemo.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import sg.edu.nus.restdemo.model.Course;
import sg.edu.nus.restdemo.service.CourseService;

@CrossOrigin(origins = "http://localhost:4200") // for angular
@RequestMapping("/api/courses")
@RestController
public class CourseAPIController {
	
	@Autowired
	private CourseService cSvc;

	@GetMapping
	public ResponseEntity<Object> getAllCourses() {
		System.out.println(">>> HIT GET /api/courses");
		List<Course> courses = cSvc.getAllCourses();
		if (courses == null || courses.size() <= 0)
			return ResponseEntity.status(HttpStatus.NOT_FOUND)
				.body("No courses available");
		return ResponseEntity.ok(courses);
	}

	@GetMapping("/inactive")
	public ResponseEntity<Object> getInactiveCourses() {
		System.out.println(">>> HIT GET /api/courses/inactive");
		List<Course> courses = cSvc.getInactiveCourses();
		if (courses == null || courses.size() <= 0)
			return ResponseEntity.status(HttpStatus.NOT_FOUND)
				.body("No inactive courses available");
		return ResponseEntity.ok(courses);
	}
	
	@GetMapping("/active")
	public ResponseEntity<Object> getActiveCourses() {
		System.out.println(">>> HIT GET /api/courses/active");
		List<Course> courses = cSvc.getActiveCourses();
		if (courses == null || courses.size() <= 0)
			return ResponseEntity.status(HttpStatus.NOT_FOUND)
				.body("No active courses available");
		return ResponseEntity.ok(courses);
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<Object> getCourseById(@PathVariable Long id) {
		System.out.println(">>> HIT GET /api/courses/" + id);
		if (id == null || id <= 0)
			return ResponseEntity.badRequest().body("Invalid ID");
		Optional<Course> optCourse = cSvc.findCourseById(id);
		if (optCourse.isEmpty()) 
			return ResponseEntity.status(HttpStatus.NOT_FOUND)
				.body("No such course available");
		else 
			return ResponseEntity.ok(optCourse.get());
	}

	@PostMapping("/add")
	public ResponseEntity<Object> addCourse(@ModelAttribute Course course) { // @ModelAttribute for form data
		System.out.println(">>> HIT POST /api/courses/add");
		if (course == null)
			return ResponseEntity.badRequest().body("Invalid course data");
		try {
			Course saved = cSvc.saveCourse(course);
				return ResponseEntity.status(HttpStatus.CREATED).body(saved);
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
				.body("Error on save: " + e.getMessage());
		}
	}
	
	@PutMapping("/update/{id}")
	public ResponseEntity<Object> updateCourse(@PathVariable Long id,
		@RequestBody Course newCourse) { // @RequestBody for JSON data
		System.out.println(">>> HIT PUT /api/courses/update/" + id);
		System.out.println(">>> New course: " + newCourse);
		
		// if data received is invalid, send 400 status
		if (newCourse == null || id == null || id <= 0)
			return ResponseEntity.badRequest().body("Invalid ID");
		
		// retrieve optional and check whether empty
		Optional<Course> optCourse = cSvc.findCourseById(id);
		if (optCourse.isEmpty())
			return ResponseEntity.status(HttpStatus.NOT_FOUND)
				.body("No such course available");
		
		// course obj is present from here
		try {
			Course saved = cSvc.saveCourse(optCourse.get());
				return ResponseEntity.status(HttpStatus.CREATED).body(saved);
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
				.body("Error on save: " + e.getMessage());
		}
	}
	
	@DeleteMapping("/delete/{id}")
	public ResponseEntity<String> deleteCourseById(@PathVariable Long id) {
		System.out.println(">>> HIT DELETE /api/courses/delete/" + id);
		
		if (id == null || id <= 0)
			return ResponseEntity.badRequest().body("Invalid ID");
		
		if (cSvc.findCourseById(id).isEmpty())
			return ResponseEntity.status(HttpStatus.NOT_FOUND)
				.body("No such course available");

		try {
			cSvc.deleteCourseById(id);
			return ResponseEntity.noContent().build();
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
				.body("Delete was unsuccessful: " + e.getMessage());
		}
		
	}
	
}
