### LLM (Large Language Model)

    - AI model treniran na ogromna kolicina tekst, za da razbira i generira jazik kako covek

    - Raboti taka sto go predviduva sledniot najverojaten zbor (token) - povtorno i povtorno, dodeka nego sostavi celiot odgovor

    - Primeri: ChatGPT, Claude, Gemini,  Copilot, DeepSeek, Cohere Command ...

### NLP (Natural Language Processing)

    - Oblast od AI koja im ovozmozuva na kompjuterite da go razberat i generiraat coveckiot jazik

    - LLM modelite se del od NLP

### Tokeni

    - Token = parce tekst (zborm dek od zbor ili interpunkcija). PrimerL "Hello, world!" = 4 tokeni

    - Se trosat tokeni i za prasanjeto (input) i za odgovorot (output)

    - Povek tokeni = pobaven odgovor i pogolema cena kaj API-ja sto se plakaat

### Prompt

    - Prompt = ona sto mu go prakame na AI modelot (prasanje, naredba, primer, konteks)

    - Los prompt: "Napravi mi aplikacija so koja sto ke stanam milijader"

    - Dobar prompt: jasna cel, kontekst, format i ogranicuvanja. Primer: "Napisi mi tekst za Coherent do 100 zborovi".

### System message

    - Instrukcija koja AI ja dobiva PRED SEKOE PRASANJE - ja odreduva negovata "uloga" i odnesuvanje

    - Kaj nas: "Ti si asistent na studentite od Semos Akademija"

### Temperature

    - Broj od 0 do 1

    - 0 = precizni, skoro isti odgovori sekoj pat (fakti, kod)

    - 1 = kreativni, razlcini odgovori (prikazni, idei)

### Cohere

    - Platforma so AI modeli (LLM). Trial API klucot e besplaten, no ima ogranicuvanje na brojot na baranjata (requests)

    - Playground: https://dashboard.cohere.com/playground/chat

    - API kluc go cuvame vo .env - znaci ne treba da go prikacuvame na GitHub

### Nasiot backend

    Postman -> Nas express server (POST /api/chat) -> Cohere AI(LLM)

    - body {"prompt": "prasanje", "temperature": "0.3"} (temperature ne e zadolzitelen)

    - Ke ni vrakja odgovor (answer) + kolku tokeni se potrosile (inputTOkens, outputTokens)

### Cesti greski

    - 400 -> prazen prompt ili temperature ne e broj od 0 do 1

    - 401 -> najverojatno sme go zgresile COHERE_API_KEY vo .env

    - 429 -> premnogu baranja (Trial key) - mora da pocekame bidejki sme na trial besplatna verzija

### Kako da ja startuvame aplikacijata od ovoj cas:

    - cd backend -> npm install -> npm run dev