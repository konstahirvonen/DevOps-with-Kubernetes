FROM node:24

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY index.js app.js db.js ./
COPY routes ./routes

CMD ["node", "index.js"]