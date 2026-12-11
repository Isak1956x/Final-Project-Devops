const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.get("/", (_request, response) => {
  response.type("text/plain").send("Hola Mundo");
});

app.get("/health", (_request, response) => {
  response.json({ status: "ok" });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Aplicación escuchando en el puerto ${port}`);
  });
}

module.exports = app;
