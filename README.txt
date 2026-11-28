CHRISTMAS LEVEL 24 — VERSION CON ACCESO PRIVADO
================================================

IMPORTANTE: GitHub Pages por sí solo no puede proteger una página con contraseñas.
Esta versión usa GitHub como repositorio de código y Vercel (plan gratuito) para
ejecutar las funciones de servidor. El repositorio puede ser público; las
contraseñas y la lista de regalos se guardan como variables privadas en Vercel.

ARCHIVOS
- index.html: página gamer en español.
- api/: funciones de servidor para iniciar/cerrar sesión y entregar un regalo.
- lib/auth.js: validación de sesión del servidor.
- private/private-data.json: datos privados de 48 regalos y tokens QR. NO SUBIR A GITHUB.
- generar_qr.py: crea 48 PNG y un PDF de tarjetas QR.
- .gitignore: excluye private/, .env, QR y archivos temporales.

PASO 1 — PREPARAR GITHUB
1. Descomprime este ZIP.
2. En GitHub crea un repositorio llamado christmas-level-24.
3. Puede ser Public. El contenido privado NO se sube.
4. Sube index.html, package.json, vercel.json, .gitignore y las carpetas api y lib completas.
5. NO subas la carpeta private ni el archivo private/private-data.json.

PASO 2 — CREAR EL PROYECTO EN VERCEL
1. Entra a https://vercel.com/ e inicia sesión con GitHub.
2. Pulsa Add New > Project.
3. Importa el repositorio christmas-level-24.
4. Deja Framework Preset como Other y Root Directory como ./ .
5. Pulsa Deploy. La primera publicación se hará sin regalos configurados.

PASO 3 — CONFIGURAR LOS SECRETOS EN VERCEL
En Vercel abre el proyecto > Settings > Environment Variables. Agrega estas 4 variables
para Production (y Preview si quieres probar desde previews):

RITA_PASSWORD
ANDREW_PASSWORD
SESSION_SECRET
CHRISTMAS_DATA

- RITA_PASSWORD: crea una contraseña larga y distinta para Rita.
- ANDREW_PASSWORD: crea otra contraseña larga y distinta para Andrew.
- SESSION_SECRET: pega una cadena aleatoria larga (mínimo 32 caracteres).
- CHRISTMAS_DATA: pega TODO el contenido de private/private-data.json (JSON completo).

Para copiar CHRISTMAS_DATA: abre private/private-data.json con Bloc de notas,
Ctrl+A, Ctrl+C y pega el contenido como valor de la variable.
No pongas estas contraseñas ni el JSON privado en GitHub, en index.html ni en mensajes públicos.

Después de guardar las variables, ve a Deployments y pulsa Redeploy en el último despliegue.
Si no aparecen las variables, confirma que las agregaste al entorno Production.

PASO 4 — PROBAR
1. Abre la URL de Vercel.
2. Elige Rita e inicia sesión con su contraseña.
3. Cierra sesión y prueba Andrew con su contraseña.
4. Comprueba que un QR de Rita no abre con la cuenta de Andrew (y viceversa).
5. La sesión dura 8 horas y la cookie es HttpOnly, Secure y SameSite=Strict.

PASO 5 — GENERAR LOS 48 QR
Cuando la URL de Vercel ya funcione:
1. Instala Python si no lo tienes.
2. En la carpeta del proyecto abre CMD/Terminal.
3. Ejecuta: pip install qrcode[pil] reportlab
4. Ejecuta: python generar_qr.py https://TU-PROYECTO.vercel.app
5. Se crea 48_QR_Christmas_Level_24.pdf y la carpeta qr con los 48 PNG.

PRIVACIDAD Y LIMITACIONES
- GitHub público deja visible el código fuente, pero no las contraseñas ni los regalos,
  siempre que respetes el paso de NO subir private/.
- Los textos y tokens de los regalos se guardan en CHRISTMAS_DATA en Vercel.
- Quien tenga un QR puede conocer su enlace, pero necesita iniciar sesión.
- Cada cuenta solo puede abrir los regalos asignados a ese jugador.
- No compartas las contraseñas. Usa contraseñas únicas y difíciles de adivinar.
- La autenticación usa sesiones firmadas en el servidor. No es un sistema empresarial:
  no incluye recuperación de contraseña ni límite persistente de intentos de login.
- Cambia los textos de premios editando private/private-data.json. Después actualiza
  CHRISTMAS_DATA en Vercel y vuelve a desplegar. Conserva los tokens para no invalidar QR.

NOTA
Los regalos incluidos son textos de ejemplo. Antes de imprimir los QR, personaliza
private/private-data.json con las sorpresas reales que quieras entregar.
