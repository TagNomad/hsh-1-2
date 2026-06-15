package com.example.usermanagement.mapper;

import java.util.List;

import com.example.usermanagement.entity.User;
import org.apache.ibatis.annotations.Param;

public interface UserMapper {
    int countAll();

    List<User> findAll(@Param("keyword") String keyword);

    User findById(@Param("id") Long id);

    User findByUsername(@Param("username") String username);

    int insert(User user);

    int update(User user);

    int deleteById(@Param("id") Long id);
}
