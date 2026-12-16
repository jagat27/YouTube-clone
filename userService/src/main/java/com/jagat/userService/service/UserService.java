package com.jagat.userService.service;


import com.jagat.userService.model.User;
import com.jagat.userService.dao.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository repository;
    private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(12);

    public void add(User user) {
        if(user.getMailId()==null){
            user.setMailId(null);
        }
        user.setPassword(encoder.encode(user.getPassword()));
        repository.save(user);
    }

}
