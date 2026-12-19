FROM node:24

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY index.js generator.js ./

CMD ["node", "index.js"]