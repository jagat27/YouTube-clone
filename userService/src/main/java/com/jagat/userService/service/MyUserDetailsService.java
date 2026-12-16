package com.jagat.userService.service;

import com.jagat.userService.dao.UserRepository;
import com.jagat.userService.model.User;
import com.jagat.userService.model.UserPrincipal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;


@Service
public class MyUserDetailsService implements UserDetailsService {

    @Autowired
    private UserRepository repository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = repository.findByUsername(username);

        if(user == null){
            System.out.println("Not found");
            throw new UsernameNotFoundException("404");
        }

        return new UserPrincipal(user);
    }

}
