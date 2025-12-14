# In progress
<<<<<<< HEAD
=======

#Database:

Set up with PostgreSQL(psql), tables created using init.sql in pgAdmin-4 GUI app. 

To properly configure psql in src\main\resources\application.properties add your password and your username that
you have set when downloading psql.

`spring.datasource.username=<your_username>
spring.datasource.password=<your_password>`

In pgAdmin-4 create new database called dziennikElektronicznyDB and in Query Tool run the command from init.sql

In your IDE (f.e. VSCode) open a new GitBash terminal and type

`psql -U <your_username> -d dziennikElektronicznyDB -h localhost`

You will be asked to type in your password
if you see
`dziennikElektronicznyDB=#` 
everything is correct

#Frontend
Move into the frontend directory

`cd ./frontend/frontend`

start React environment in a new GitBash terminal
`npm start`

# Backend

make sure you have Java 21 or higher, spring-boot installed and Maven in your IDE. 

if you have everything set up then in a new GitBash terminal run
`mvn clean spring-boot:run`

## In total you should have 3 GitBash terminals running at the same time

Port for Backend: localhost:8080
Port for Frontend: localhost:3000
>>>>>>> API-backend
