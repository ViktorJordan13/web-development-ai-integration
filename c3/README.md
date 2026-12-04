### CORS (Cross-Origin Resource Sharing)

- React raboti na localhost:5173, backend-ot na localhost:10000 - "razlicni origin-i"

- Browserot gi blokira takvite baranja, osven ako backend-ot ne gi dozvoli -> app.use(cors())

- cors() mora da bide PRED expressjwt

### Soil model

    - name, type, ph(0-14), humus (%), texture, color, location, seaLevel (m), charecteristics, culture [niza]

    - POST /api/soil/sample - dodava 10 primeroci (samo ednas)

### RAG (Retrieval-Augmented Generation)

    - Problem: AI-to (Cohere) Ne gi znae nasite podatoci

    - 1. Retrieve - gi zemame pocvite od MongoDB

    - 2. Augment - gi pretvorame vo tekst i gi stavame vo system message

    - 3. Generate - AI-to odgovara SAMO od tie podatoci (ako go nema odgovorot -> kazuva deka ne znae)

    - Sekoe prasanje gi prakja SITE pocvi -> poveke pocvi === poveke tekst -> poveke tokeni

### Soil ruti (site baraat token)

    - GET /api/soil - site pocvi

    - POST /api/soil - nova pocva (name e zadolzitelno)

    - POST /api/soil/sample - 10 primeroci

    - POST /api/soil/chat - body {"prompt": "Koja pocva e najdobra za odgleduvanje grozje?"}

# React (web)

    - npm create vite@6 web -- --template react

    - npm install react-router@7 axios react-jwt

    - api/axios.js - edno mesto za URL-to + avtomatski token na sekoe baranje (ke go koristime na naredniot cas)

    - Root - nav + <Outle /> (so ova tuka ja prikazuvame momentalnata strana)

    - ProtectedRoute - nema token ili e istecen -> /login

    - Login - POST /api/auth/login -> token vo localStorage

    - Homepage - decodeToken -> ime, email i uloga od tokenot (bez baranje do serverot)

### Kako da ja startuvame aplikacijata od ovoj cas:

    - Terminal 1: cd backend -> npm install -> npm run dev

    - Terminal 2: cd web -> npm install -> npm run dev -> http://localhost:5173

