setting up back-end:

cd ./Back-end
create .env file with variables from "envvariables.txt"
have a local verson of mongodb running
npm install
npm run start
run ./seeds/seedAll.js to seed database

setting up front end:

cd Front-end
create .env with front en variable from "envvariables.txt" make sure bort matches serverport eg "http://localhost:1567"
npm install
npm run dev

project should work!
