FROM node:22-slim
WORKDIR /app

# install shared dependencies (geolib)
COPY shared/package*.json ./shared/
RUN cd shared && npm install --omit=dev

# install backend dependencies
COPY backend/package*.json ./backend/
RUN cd backend && npm install --omit=dev

# copy the source code
COPY shared ./shared
COPY backend ./backend

WORKDIR /app/backend
ENV PORT=5000
EXPOSE 5000
CMD ["npm", "start"]