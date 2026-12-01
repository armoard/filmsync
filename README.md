# FilmSync


I built FilmSync to answer a question I often have when choosing a movie: *what did my friends think of it?* Search for a film, open its page and see how people you follow rated it. You can write your own review, discuss it in the comments and pin your favorite films to your profile.


[FilmSync.webm](https://github.com/user-attachments/assets/41c80f7b-4d59-4b49-ba81-1b7a94cdfa69)


## How I built it

I built the backend in **Java 17 with Spring Boot** and later migrated the frontend from **HTMX to React**, keeping the original design and URLs. Spring MVC serves each page with its initial data. React handles interactions such as searching for movies and posting comments, and reuses the same components across profiles and review pages.

| Technology | Role in FilmSync |
| --- | --- |
| Spring Security | Handles sign-in and protects actions such as writing reviews and editing profiles. |
| MySQL, Spring Data JPA and Hibernate | Store users, follows, reviews and comments. These relationships let each movie page show reviews from people you follow. |
| TMDB API | Powers movie search and supplies film details and posters. |
| Amazon S3 | Stores uploaded profile pictures. |
| JavaMail | Sends verification codes during registration. |

## Run locally

1. Install Java 17 and Maven, then create a MySQL database named `filmsync`.
2. Copy `.env.example` to `.env` and fill in your database and service credentials. For profile uploads, configure your S3 bucket and region in `src/main/resources/application.yml`.
3. From the project root, run `mvn spring-boot:run` and open [localhost:8080](http://localhost:8080).

The compiled React bundle is included. After editing the frontend, run `npm ci` and `npm run build` from `frontend/`. To build and test the project, run `mvn verify` from the repository root.
