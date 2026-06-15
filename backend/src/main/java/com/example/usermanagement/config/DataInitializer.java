package com.example.usermanagement.config;

import com.example.usermanagement.dto.UserCreateRequest;
import com.example.usermanagement.mapper.UserMapper;
import com.example.usermanagement.service.UserService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    private final UserMapper userMapper;
    private final UserService userService;

    public DataInitializer(UserMapper userMapper, UserService userService) {
        this.userMapper = userMapper;
        this.userService = userService;
    }

    @Override
    public void run(String... args) {
        if (userMapper.countAll() == 0) {
            UserCreateRequest admin = new UserCreateRequest();
            admin.setUsername("admin");
            admin.setPassword("123456");
            admin.setNickname("系统管理员");
            admin.setEmail("admin@example.com");
            admin.setPhone("13800000000");
            admin.setRole("ADMIN");
            admin.setStatus(1);
            userService.create(admin);
        }
    }
}
