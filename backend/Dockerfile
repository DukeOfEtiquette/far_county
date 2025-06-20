FROM node:18
WORKDIR /app
COPY package.json yarn.lock* package-lock.json* ./
RUN if [ -f yarn.lock ]; then yarn install --frozen-lockfile; else npm ci; fi
COPY . .
RUN npx prisma generate
RUN npm run build
CMD ["node", "build/index.js"]
