package com.example.demo1.controller;

import com.example.demo1.dto.profile.UserProfileDto;
import com.example.demo1.dto.review.MovieState;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.web.servlet.ModelAndView;
import org.thymeleaf.context.Context;
import org.thymeleaf.spring6.SpringTemplateEngine;
import org.thymeleaf.templateresolver.ClassLoaderTemplateResolver;

import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

import static org.junit.jupiter.api.Assertions.*;

class ReactViewsTest {
    private final ObjectMapper mapper = new ObjectMapper().findAndRegisterModules();
    private final PageJson pageJson = new PageJson(mapper);

    private String render(String page, Map<String, Object> model) throws Exception {
        ModelAndView view = new ModelAndView(page, model);
        pageJson.postHandle(null, null, this, view);
        ClassLoaderTemplateResolver resolver = new ClassLoaderTemplateResolver();
        resolver.setPrefix("templates/");
        resolver.setSuffix(".html");
        resolver.setCharacterEncoding("UTF-8");
        SpringTemplateEngine engine = new SpringTemplateEngine();
        engine.setTemplateResolver(resolver);
        Context context = new Context();
        context.setVariables(view.getModel());
        return engine.process(page, context);
    }

    private JsonNode payload(String html, String id) throws Exception {
        var match = Pattern.compile("id=\"" + id + "\"[^>]*>(.*?)</script>", Pattern.DOTALL).matcher(html);
        assertTrue(match.find(), id);
        return mapper.readTree(match.group(1));
    }

    @Test
    void profileRoundTripsUserTextWithoutClosingItsScript() throws Exception {
        String bio = "A < B & </script> and a quote \"";
        UserProfileDto profile = UserProfileDto.builder().username("tester").isOwnProfile(true).description(bio).build();
        String html = render("profile", Map.of("profile", profile));
        JsonNode data = payload(html, "profile");
        assertEquals(bio, data.path("description").asText());
        assertTrue(data.path("ownProfile").asBoolean());
        assertFalse(html.contains(bio));
    }

    @Test
    void movieStateUsesTheKeysReadByReact() throws Exception {
        MovieState state = new MovieState();
        state.setFavorite(true);
        state.setReviewed(true);
        String html = render("movie-details", Map.of("movieState",state,"movieDetails",Map.of("id",42),"friendsReviews",List.of()));
        assertTrue(payload(html,"movieState").path("favorite").asBoolean());
        assertTrue(payload(html,"movieState").path("reviewed").asBoolean());
        assertEquals(42,payload(html,"movieDetails").path("id").asInt());
        assertTrue(payload(html,"friendsReviews").isArray());
    }

    @Test
    void allOtherViewsMountReactWithTheirInitialData() throws Exception {
        Map<String,Object> model = Map.of("users",List.of(),"reviews",List.of(),"review",Map.of("author","tester"),
            "username","tester","currentPage",1,"totalPages",3,"navbarUserProfile",Map.of("username","tester","profilePictureUrl","/photo.png"));
        for (String view : List.of("welcome","home","social","followers","following","all-reviews","review-page","error/404","error/500")) {
            String html = render(view,model);
            assertTrue(html.contains("src=\"/js/filmsync.js\""), view);
            assertTrue(html.contains("data-page=\"" + view.replace("error/","") + "\""),view);
            if (List.of("social","followers","following").contains(view)) assertTrue(payload(html,"users").isArray());
            if (view.equals("all-reviews")) {
                assertTrue(payload(html,"reviews").isArray());
                assertTrue(html.contains("data-current-page=\"1\""));
            }
            if (view.equals("review-page")) assertEquals("tester",payload(html,"review").path("author").asText());
        }
    }
}
