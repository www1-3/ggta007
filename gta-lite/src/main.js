// src/main.js
fetch('assets/data.json')
  .then(response => response.json())
  .then(data => {
    console.log(data); // Verwende die JSON-Daten für die Spiel-Logik
  });
