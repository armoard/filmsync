package com.example.demo1.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.HandlerInterceptor;
import org.springframework.web.servlet.ModelAndView;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.util.List;
import java.util.Map;

@Configuration
public class PageJson implements WebMvcConfigurer, HandlerInterceptor {
    private static final Map<String, List<String>> FIELDS = Map.of(
        "movie-details", List.of("movieDetails", "movieState", "friendsReviews"),
        "profile", List.of("profile"),
        "social", List.of("users"),
        "followers", List.of("users"),
        "following", List.of("users"),
        "all-reviews", List.of("reviews"),
        "review-page", List.of("review")
    );

    private final ObjectMapper mapper;

    public PageJson(ObjectMapper mapper) {
        this.mapper = mapper;
    }

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(this);
    }

    @Override
    public void postHandle(HttpServletRequest request, HttpServletResponse response,
                           Object handler, ModelAndView view) throws Exception {
        if (view == null || view.getViewName() == null) return;
        for (String field : FIELDS.getOrDefault(view.getViewName(), List.of())) {
            // HTML recognizes closing script tags even in an application/json element.
            String json = mapper.writeValueAsString(view.getModel().get(field));
            view.addObject(field + "Json", json.replace("<", "\\u003c"));
        }
    }
}
