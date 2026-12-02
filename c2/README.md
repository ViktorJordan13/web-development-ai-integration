### Struktura na proektot

    - handlers/ - sto se slucuva na sekoja ruta (kontroleri)

    - pkg/ - databaza i modeli koi gi koristat handler-ite

    - aiSystem.js - komunijacija so Cohere (ai.js od minatiot cas)

    - aiController.js - rutata api/chat (od minatiot cas)

### MongoDB i User model

    - Korisnicite se cuvaat vo kolekcijata "users" (databaza "ai-module")

    - Lozinkata NIKOGAS ne se cuva kako obicen tekst - se hashira so bcrypt pred da se zacuva

    - Sekoj nov korisnik ima uloga "user". Admin se pravi racno vo Atlas (role: "admin")

### JWT (JSON Web Token)

    - Pri login serverot vrakja token - "digitalna propusnica" za korisnikot

    - Vo tokenot ima payload: id, name, email, role (BEZ lozinka!)

    - Tokenot e potpisan so JWT_SECRET - ako nekoj go promeni, serverot vednas znae

    - Tokenot moze sekoj da go PROCITA(jwt.io), no samo serverot moze da go POTPISE

    - JWT_EXPIRES - kolku vreme vazi tokenot (7d = 7 dena)

### express-jwt

    - Gi zastituva site ruti - bara header: Authorization: Bearer <token>

    - unless - ruti koi NE baraat token (signup(register), login, ...)

    - req.auth - podatocite od tokenot, dostapni vo sekoj handler

### RBAC (Role Based Access Control)

    - Razlicni ulogi imaat razlicen pristap

    - GET /api/users - samo admin. Obien user dobiva 403 Forbidden

### Ruti

    - POST /api/auth/signup - body {"name": "Ana", "email": "ana@test.com", "password": "1234"}

    - POST /api/auth/login - body {"email": "ana@test.com", "password": "1234"} -> vrakja token

    - POST /api/chat - body {"prompt": "prasanje", "temperatyre": 0.3}

    - GET /api/users - samo admin (Authorization -> Bearer Token)

### Status Kodovi

    - 400 -> nedostasuvaat podatoci ili email-ot veke postoi

    - 401 -> pogresen email/lozinka, ili nema/nevaliden token

    - 403 -> imas token, no nemas dozvola (ne si admin)

### Kako da ja startuvame aplikacijata

    - cd backend -> npm install -> npm run dev