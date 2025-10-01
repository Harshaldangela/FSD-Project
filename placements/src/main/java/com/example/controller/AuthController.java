package com.example.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.entity.Faculty;
import com.example.entity.Student;
import com.example.repository.FacultyRepository;
import com.example.repository.StudentRepository;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@RestController
@RequestMapping("/api")
public class AuthController {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private FacultyRepository facultyRepository;

    // ========================= STUDENT LOGIN =========================
    @PostMapping("/slogin")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String password = request.get("password");

        Optional<Student> studentOptional = studentRepository.findByUsername(username);
        if (studentOptional.isPresent()) {
            Student student = studentOptional.get();
            if (student.getPass().equals(password)) {
                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("token", "dummy");
                Map<String, Object> user = new HashMap<>();
                user.put("id", student.getId());
                user.put("role", "student");
                user.put("name", student.getName()); // Add student name to response
                user.put("course", student.getCourse()); // Add student course to response
                user.put("batch", student.getBatch()); // Add student batch to response
                response.put("user", user);
                return ResponseEntity.ok(response);
            }
        }
        Map<String, Object> errorResponse = new HashMap<>();
        errorResponse.put("success", false);
        errorResponse.put("error", "Invalid credentials");
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorResponse);
    }

    // ========================= STUDENT SIGNUP =========================
    @PostMapping("/ssignup")
    public ResponseEntity<Map<String, Object>> registerStudent(@RequestBody StudentRegistrationDto registrationDto) {
        Map<String, Object> response = new HashMap<>();

        if (studentRepository.findByUsername(registrationDto.getUsername()).isPresent()) {
            response.put("success", false);
            response.put("error", "Username already exists");
            return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
        }

        if (studentRepository.findByEmail(registrationDto.getEmail()).isPresent()) {
            response.put("success", false);
            response.put("error", "Email already registered");
            return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
        }

        Student student = new Student();
        student.setUsername(registrationDto.getUsername());
        student.setPass(registrationDto.getPassword());
        student.setName(registrationDto.getName());
        student.setEmail(registrationDto.getEmail());
        student.setContact(registrationDto.getContact());
        student.setBatch(registrationDto.getBatch());
        student.setCourse(registrationDto.getCourse());

        studentRepository.save(student);

        response.put("success", true);
        response.put("message", "Student registered successfully");
        response.put("studentId", student.getId());

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // ========================= FACULTY LOGIN =========================
    @PostMapping("/tlogin")
    public ResponseEntity<Map<String, Object>> facultyLogin(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String password = request.get("password");

        Optional<Faculty> facultyOptional = facultyRepository.findByUsername(username);
        if (facultyOptional.isPresent()) {
            Faculty faculty = facultyOptional.get();
            if (faculty.getPassword().equals(password)) {
                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("token", "dummy");
                Map<String, Object> user = new HashMap<>();
                user.put("id", faculty.getT_id());
                user.put("role", "faculty");
                user.put("name", faculty.getName()); // Add faculty name to response
                user.put("subject", faculty.getSubject()); // Add faculty subject to response
                response.put("user", user);
                return ResponseEntity.ok(response);
            }
        }

        Map<String, Object> errorResponse = new HashMap<>();
        errorResponse.put("success", false);
        errorResponse.put("error", "Invalid credentials");
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorResponse);
    }

    // ========================= FACULTY SIGNUP =========================
    @PostMapping("/tsignup")
    public ResponseEntity<Map<String, Object>> registerFaculty(@RequestBody FacultyRegistrationDto registrationDto) {
        Map<String, Object> response = new HashMap<>();

        if (facultyRepository.findByUsername(registrationDto.getUsername()).isPresent()) {
            response.put("success", false);
            response.put("error", "Username already exists");
            return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
        }

        if (facultyRepository.findByEmail(registrationDto.getEmail()).isPresent()) {
            response.put("success", false);
            response.put("error", "Email already registered");
            return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
        }

        Faculty faculty = new Faculty();
        faculty.setUsername(registrationDto.getUsername());
        faculty.setPassword(registrationDto.getPassword());
        faculty.setName(registrationDto.getName());
        faculty.setEmail(registrationDto.getEmail());
        faculty.setContact(registrationDto.getContact());
        faculty.setSubject(registrationDto.getSubject());

        facultyRepository.save(faculty);

        response.put("success", true);
        response.put("message", "Faculty registered successfully");
        response.put("facultyId", faculty.getT_id());

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // ========================= STUDENT REGISTRATION DTO =========================
    @Getter
    @Setter
    @NoArgsConstructor
    public static class StudentRegistrationDto {
        @NotBlank(message = "Username is required")
        private String username;

        @NotBlank(message = "Password is required")
        @Size(min = 6, message = "Password must be at least 6 characters")
        private String password;

        @NotBlank(message = "Name is required")
        private String name;

        @NotBlank(message = "Email is required")
        @Email(message = "Email should be valid")
        private String email;

        @NotBlank(message = "Contact number is required")
        private String contact;

        @NotNull(message = "Batch is required")
        private Integer batch;

        @NotBlank(message = "Course is required")
        private String course;
    }

    // ========================= FACULTY REGISTRATION DTO =========================
    @Getter
    @Setter
    @NoArgsConstructor
    public static class FacultyRegistrationDto {
        @NotBlank(message = "Username is required")
        private String username;

        @NotBlank(message = "Password is required")
        @Size(min = 6, message = "Password must be at least 6 characters")
        private String password;

        @NotBlank(message = "Name is required")
        private String name;

        @NotBlank(message = "Email is required")
        @Email(message = "Email should be valid")
        private String email;

        @NotBlank(message = "Contact is required")
        private String contact;

        @NotBlank(message = "Subject is required")
        private String subject;
    }
}

