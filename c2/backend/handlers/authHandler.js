const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { create, getByEmail } = require("../pkg/user/userSchema");

// POST /api/auth/signup - registracija na nov korisnik
exports.signup = async( req, res) => {
    try{

        // "role" NAMERNO ne go zemame od req.body - inaku sekoj bi mozel da se registrira kako admin
        const { name, email, password} = req.body;

        if(!name || !email || !password){
            return res.status(400).json  ({ error: "Name, email i password se zadolzitelni!"});
        }

        const exist = await getByEmail(email);

        if(exist){
            return res.status(400).json({ error: "korisnik so ovoj email vekje postoi!"});
        }

        const newUser = await create({ name, email, password});

        return res.status(201).json({
            status: "success",
            data: {
                //lozinkata (duri i hashirana) ne ja vrakjame nazad
                user: {
                    id: newUser._id,
                    name: newUser.name,
                    emai: newUser.email,
                    role: newUser.role,
                },
            },
        });

    }catch(err){
        return res.status(500).json( { error: err.message });
    }
}

exports.login = async( req, res) => {
    
}