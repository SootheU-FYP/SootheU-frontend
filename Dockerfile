# Stage 1: Build the application
FROM node:25-alpine AS build
WORKDIR /app

ARG VITE_API_BASE_URL
ARG VITE_STRIPE_PUBLIC_KEY
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
ENV VITE_STRIPE_PUBLIC_KEY=$VITE_STRIPE_PUBLIC_KEY

#Install dependencies
COPY package*.json ./
RUN npm ci

#Copy the rest of the application code and build it
COPY . .
RUN test -n "$VITE_API_BASE_URL" || (echo "VITE_API_BASE_URL is required at build time" && exit 1)
RUN npm run build


# Stage 2: Serve the application with Nginx
FROM nginx:alpine

# Copy the built application from the build stage to the Nginx HTML directory
COPY --from=build /app/dist /usr/share/nginx/html

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80 to the outside world
EXPOSE 80

# Start Nginx when the container launches
CMD ["nginx", "-g", "daemon off;"]
