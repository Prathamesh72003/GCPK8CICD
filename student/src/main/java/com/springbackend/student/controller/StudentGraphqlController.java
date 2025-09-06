package com.springbackend.student.controller;

import com.springbackend.student.entity.Student;
import com.springbackend.student.repository.StudentRepository;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.List;
import java.util.Optional;

@Controller
@CrossOrigin(origins = "*")
public class StudentGraphqlController {

    private final StudentRepository repo;

    public StudentGraphqlController(StudentRepository repo) {
        this.repo = repo;
    }

    @QueryMapping
    public List<Student> students() {
        return repo.findAll();
    }

    @QueryMapping
    public Student studentById(@Argument Long id) {
        Optional<Student> s = repo.findById(id);
        return s.orElse(null);
    }

    @MutationMapping
    public Student createStudent(@Argument String name, @Argument String email) {
        Student s = new Student();
        s.setName(name);
        s.setEmail(email);
        return repo.save(s);
    }

    @MutationMapping
    public Boolean deleteStudent(@Argument Long id) {
        if (!repo.existsById(id)) return false;
        repo.deleteById(id);
        return true;
    }

}
