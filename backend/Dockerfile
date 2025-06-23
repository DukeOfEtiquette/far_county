FROM node:18-slim
RUN apt-get update -y && \
    apt-get install -y openssl && \
    rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npx prisma generate
EXPOSE 4000
CMD ["node", "dist/index.js"]
