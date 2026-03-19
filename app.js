const express = require('express');
const app= express();

/*
app.get("/", (req, rep) => {
  rep.send("<h1>Bienvenu sur ma page(Jojo)<h1>");
});
*/

app.get("/Acceuil", (req, rep) => {
  rep.status(200).sendFile("acc.html", {root: __dirname});
});
app.get("/Profil", (req, rep) => {
  rep.status(200).sendFile("pro.html", {root: __dirname});
});

app.get("/", (req, rep) => {
  rep.status(300).redirect("/Acceuil");
});

app.use((req, rep) => {
  rep.status(404).sendFile("err.html", {root: __dirname});
});

app.listen(3007, () => {
  console.log("Serveur lancer sur localhost:3007 ");
});
//console.log("Erreur de lancement du serveur !");


