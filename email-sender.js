// email-sender.js
const nodemailer = require("nodemailer");

// ⚠️ Remplace par tes vraies infos Gmail ou SMTP
let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "meledje.david@gmail.com", // ton adresse
        pass: "123456", // mot de passe ou app password
    },
});

let mailOptions = {
    from: "meledje.david@gmail.com",
    to: "meledje.david@outlook.fr",
    subject: "Test Node.js",
    text: "Hello depuis Node.js avec Nodemailer !",
};

transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        return console.log(error);
    }
    console.log("Email envoyé :", info.response);
});
