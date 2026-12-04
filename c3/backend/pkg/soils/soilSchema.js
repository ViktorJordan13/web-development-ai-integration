const mongoose = require ("mongoose");

const soilSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    type: String,
    ph: {
        type: Number,
        min: 0, // ph e sekogas od 0 do 14
        max: 14
    },
    humus: Number, // procent organska materija - BROJ, za da mozeme da sporeduvame
    texture: String,
    color: String,
    location: String,
    seaLevel: Number, // nadmorska visocina vo metri
    characteristics: String,
    culture: [String], // kulturi koi uspevaat na ovaa pocva
    dateOfCreation: {
        type: Date,
        default: Date.now
    },
});

const Soil = mongoose.model("Soil", soilSchema);

const create = async(data) => {
    const newSoil = new Soil(data);
    return await newSoil.save();
};

const getAll = async () => {
    return await Soil.find();
};

const count = async () => {
    return await Soil.countDocuments();
};

const addMany = async (soils) => {
    return await Soil.insertMany(soils);
};

module.exports = {
    create,
    getAll,
    count,
    addMany
}
