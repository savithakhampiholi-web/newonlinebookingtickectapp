package com.moviebooking.entity;

public enum Role {
    USER,
    ADMIN,
    ROLE_USER,
    ROLE_ADMIN;

    public String normalized() {
        return (this == ADMIN || this == ROLE_ADMIN) ? "ADMIN" : "USER";
    }
}
