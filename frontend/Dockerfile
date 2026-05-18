# Stage 1: Build React App
FROM node:18-alpine AS build

WORKDIR /app

# Copy package files first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build-time API URL (important for your project)
ARG REACT_APP_API_URL

# Make it available during build
ENV REACT_APP_API_URL=$REACT_APP_API_URL

# Build React production files
RUN npm run build


# Stage 2: Serve with Nginx
FROM nginx:alpine

# Copy build output to nginx folder
COPY --from=build /app/build /usr/share/nginx/html

# Copy nginx config (for React routing support)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose web port
EXPOSE 80

# Start nginx server
CMD ["nginx", "-g", "daemon off;"]