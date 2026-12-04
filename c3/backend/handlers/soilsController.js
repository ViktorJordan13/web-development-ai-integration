const { create, getAll, count, addMany } = require("../pkg/soils/soilSchema");
const { chatWithAI } = require("./aiSystem");

// POST /api/soil - dodava nova pocva
exports.createSoil = async(req, res) => {
    try{
        const soil = await create(req.body);
        return res.status(201).json(soil);

    }catch(err){
        // ValidationError - na pr ni fali "name" ili ph e 20
        if( err.name === "ValidationError"){
            return res.status(400).json({ error: err.message });
        }
        return res.status(500).json({ error: err.message });
    }
};

// GET /api/soil - gi vrakja site pocvi
exports.getAllSoils = async(req, res) => {
    try{
        const soils = await getAll();
        return res.status(200).json(soils);
    }catch(err){
        return res.status(500).json({ error: err.message })
    }
}

// RAG (Retrieval-Augmented Generation)
// 1. Retrieve - gi zemame pocvite od NASATA databaza
// 2. Augment - gi stavame vo prompt-ot (system message) kako kontekst
// 3. Generate - AI-to odgovara SAMO od tie podatoci

// POST /api/soil/chat - body { "prompt": "..."}
exports.chatAboutSoils = async(req, res) => {
    try{

        const prompt = (req.body.prompt || "").trim();

        if(!prompt){
            return res.status(400).json({ error: "Prompt is required!"});
        }

        //1. RETRIEVE
        const soils = await getAll();

        if (soils.length === 0){
            return res.status(400).json({ error: "Nema pocvi vo bazata! Prvo povikajte POST /api/soil/sample"});
        };

        // 2. AUGMENT - sekoja pocva vo eden red tekst

        // .join("\n") - bez nego AI-to dobiva edna izmesana niza, a ne podreden tekst
        const context = soils
            .map(
                (s) => 
                `- ${s.name} (${s.type}): pH ${s.ph}, humus ${s.humus}%, texture: ${s.texture},
                color: ${s.color}, location: ${s.location}, sea level: ${s.seaLevel}m,
                characteristics: ${s.characteristics}, cultures: ${s.culture.join(", ")}`  
            )
            .join("\n");

        const systemMessage = `
        
        You are an expert on soils in Macedonia.
        Answer ONLY by using the soil data below
        If the answer is not in the data, say that you don't have that information.
        Answer briefly and clearly, in the same language as the question

        Soil data:
        ${context}`;

        // 3. GENERATE - niska temperature = drzi se do faktite
        const result = await chatWithAI(prompt, 0.2, systemMessage);

        return res.status(200).json({
            prompt,
            ...result,
        });

    }catch (err) {
        console.log(err);
        // Cohere vrakja statusCode (401 = pogresen API key, 429 = premnogu baranja)
        return res.status( err.statusCode || 500).json({ error: err.message })
    }
};

// POST /api/soil/sample - dodva 10 primeroci na pocvi (samo ednas)
exports.addSampleSoils = async(req, res) => {
    try{
        const existing = await count();
        // za da ne se dupliraat podatocite vo Mongo, ako dvapati go povikame, AI-to bi gi gledalo pocvite dvapati
        if (existing > 0){
            return res.status(400).json({ error: `Vo bazata veke ima ${existing} pocvi!`});
        }

        const sampleSoils = [
            {
                name: "Chernitsa",
                type: "Chernozem",
                ph: 6.8,
                humus: 3.5,
                texture: "clayey",
                color: "dark brown",
                location: "Pelagonia",
                seaLevel: 600,
                characteristics: "Fertile soil, rich in humus, suitable for cereal crops.",
                culture: ["wheat", "barley", "sunflower"],
            },
            {
                name: "Alluvial Soil",
                type: "Alluvial",
                ph: 7.2,
                humus: 2.1,
                texture: "sandy",
                color: "light brown",
                location: "Vardar Valley",
                seaLevel: 150,
                characteristics: "Good drainage, suitable for orchards and vegetables.",
                culture: ["apples", "peppers", "tomatoes"],
            },
            {
                name: "Rendzina",
                type: "Rendzina",
                ph: 7.5,
                humus: 4.0,
                texture: "clay-sandy",
                color: "gray",
                location: "Ohrid-Prespa Region",
                seaLevel: 900,
                characteristics: "Carbonate soil, rich in minerals.",
                culture: ["grapes", "corn"],
            },
            {
                name: "Mountain Soil",
                type: "Mountain",
                ph: 5.8,
                humus: 2.8,
                texture: "rocky",
                color: "dark gray",
                location: "Shar Mountain",
                seaLevel: 1500,
                characteristics: "Poorly developed, suitable for pastures.",
                culture: ["clover", "meadow grass"],
            },
            {
                name: "Clay Soil",
                type: "Clay",
                ph: 6.2,
                humus: 2.5,
                texture: "clayey",
                color: "reddish",
                location: "Tikvesh Region",
                seaLevel: 200,
                characteristics: "Good for vineyards and gardening.",
                culture: ["grapes", "cucumbers"],
            },
            {
                name: "Sandy Soil",
                type: "Sandy",
                ph: 7.0,
                humus: 1.2,
                texture: "sandy",
                color: "yellow",
                location: "Gevgelija",
                seaLevel: 80,
                characteristics: "Easy to work, warms up quickly.",
                culture: ["watermelon", "melon"],
            },
            {
                name: "Solonchak",
                type: "Solonchak",
                ph: 8.5,
                humus: 0.8,
                texture: "clay-sandy",
                color: "white",
                location: "Kumanovo",
                seaLevel: 120,
                characteristics: "High salt content.",
                culture: ["barley", "corn"],
            },
            {
                name: "Rocky Soil",
                type: "Rocky",
                ph: 6.0,
                humus: 1.0,
                texture: "rocky",
                color: "gray",
                location: "Krushevo",
                seaLevel: 1100,
                characteristics: "Low fertility, suitable for forests.",
                culture: ["pine", "beech"],
            },
            {
                name: "Loam",
                type: "Loam",
                ph: 6.5,
                humus: 2.0,
                texture: "loamy",
                color: "light brown",
                location: "Strumica",
                seaLevel: 250,
                characteristics: "Good for vegetables and fruits.",
                culture: ["tomatoes", "strawberries"],
            },
            {
                name: "Mountain Chernozem",
                type: "Chernozem",
                ph: 6.9,
                humus: 3.8,
                texture: "clayey",
                color: "dark brown",
                location: "Mavrovo",
                seaLevel: 1400,
                characteristics: "Fertile, rich in organic matter.",
                culture: ["wheat", "potatoes"],
            },
        ];

        const inserted = await addMany(sampleSoils);

        return res.status(201).json({
            message: `Dodadeni se ${inserted.length} pocvi`,
            data: inserted
        });

    }catch(err){
        return res.status(500).json({ error: err.message });
    }
}