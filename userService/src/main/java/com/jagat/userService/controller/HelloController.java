package com.jagat.userService.controller;



import com.jagat.userService.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController("user")
public class HelloController {

    @Autowired
    UserService userService;

    @GetMapping()
    public String hello(){
        return "Welcome to user Service ";
    }

//    @GetMapping("allusers")
//    public List<User> getAll(){
//        return  userService.getAll();
//    }

//    @PostMapping("/login")
//    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {
//
//        String token = userService.loadUserByUsername(request.getUsername());
//
//        return ResponseEntity.ok(new LoginResponse(token));
//    }
}
