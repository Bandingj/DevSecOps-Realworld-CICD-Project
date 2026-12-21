FROM node:19-alpine3.15

LABEL org.opencontainers.image.source="https://github.com/Bandingj/DevSecOps-Realworld-CICD-Project"

WORKDIR /app

COPY . .
RUN npm install 

EXPOSE 3000
CMD ["npm","run","dev"]
