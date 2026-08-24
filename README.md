# _PROGRAMACION BACKEND_
## Moyano Oriana

## Actividad 7

Primer servidor HTTP
Ejemplo introductorio utilizando el módulo nativo de Node.js:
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


*  Despliego el servidor
*  Realizo pruebas en VITEST 
*  Y luego en CUCUMBER
