FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN mv src/proxy-docker.conf.json src/proxy.conf.json
RUN npm run ng build -- --configuration production

FROM nginx:1.29-alpine
COPY --from=build /app/dist/frontend/browser /usr/share/nginx/html

