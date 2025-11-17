// file-system.js
const fs = require("fs");

// Créer welcome.txt
fs.writeFile("welcome.txt", "Hello Node", (err) => {
    if (err) throw err;
    console.log("welcome.txt créé avec succès !");

    // Lire welcome.txt
    fs.readFile("welcome.txt", "utf8", (err, data) => {
        if (err) throw err;
        console.log("Contenu du fichier :", data);
    });
});
