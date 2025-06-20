FROM node:18-slim
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
RUN npm run build && npx prisma generate
EXPOSE 4000
CMD ["node", "dist/index.js"]
