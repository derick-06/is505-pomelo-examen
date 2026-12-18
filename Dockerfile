# Imagen de Pomelo: compila la interfaz y sirve la API de Node.js en el puerto 3000.
FROM node:24-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY . .
RUN npm test && npm run build
ENV HOST=0.0.0.0 PORT=3000 NODE_ENV=production
EXPOSE 3000
USER node
# Las claves de Supabase se pasan al ejecutar el contenedor (--env-file .env.local), nunca dentro de la imagen.
CMD ["node", "server/local.mjs"]
