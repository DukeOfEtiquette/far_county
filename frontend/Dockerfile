FROM node:18-slim
WORKDIR /app
COPY . .
RUN chmod +x setup.sh && ./setup.sh
EXPOSE 4173
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0"]
