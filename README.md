# FilmSync

Find a movie, write a review and see what your friends thought. Follow other movie fans, discuss their reviews and pin your favorite films to your profile.

[FilmSync-Luna-v3.webm](https://github.com/user-attachments/assets/7010affb-8e3a-434c-a579-6d7485464fa1)


## Stack

React renders the interface. Spring Boot and Spring Security handle requests and authentication, MySQL stores profiles and reviews, and TMDB supplies the movie catalog. Profile uploads use Amazon S3.

## Run locally

1. Install Java 17 and Maven. Create a MySQL database named `filmsync`.
2. Copy `.env.example` to `.env` and fill in your MySQL credentials and TMDB API key. Configure Gmail for email delivery and the S3 bucket and credentials for profile uploads in `src/main/resources/application.yml` and `.env`.
3. Run `mvn spring-boot:run` from the project root and open [localhost:8080](http://localhost:8080).

## Development

React pages and shared components live in `frontend/src/`. After editing them, run `npm ci` and `npm run build` from `frontend/`. Commit the rebuilt bundle in `src/main/resources/static/js/` so Spring can serve it directly. Run `mvn verify` from the root to build and test the backend.
