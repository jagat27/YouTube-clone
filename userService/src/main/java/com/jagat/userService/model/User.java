package com.jagat.userService.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@Table(name="users")
@NoArgsConstructor
@AllArgsConstructor
public class User {


        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;

        @Column(nullable = false, unique = true)
        private String username;
        private String mailId;
        private String password;

        public User(String username, String mailId, String password){
                this.username = username;
                this.password = password;
                this.mailId = mailId;
        }

        public User(String username, String password){
                this.username = username;
                this.password = password;

        }
}
