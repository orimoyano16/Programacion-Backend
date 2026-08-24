import { createServer } from "node:http";

const puerto = Number(process.env.PORT ?? 3000);

const servidor = createServer((solicitud, respuesta) => {
  respuesta.setHeader(
    "Content-Type",
    "application/json; charset=utf-8"
  );

  if (solicitud.method === "GET" && solicitud.url === "/salud") {
    respuesta.writeHead(200);
    respuesta.end(
      JSON.stringify({
        estado: "ok",
        fecha: new Date().toISOString()
      })
    );
    return;
  }

  respuesta.writeHead(404);
  respuesta.end(
    JSON.stringify({
      error: "Recurso no encontrado"
    })
  );
});

servidor.listen(puerto, () => {
  console.log(`Servidor disponible en http://localhost:${puerto}`);
});
