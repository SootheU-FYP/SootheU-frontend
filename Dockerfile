# Stage 1: Build the application
FROM node:25-alpine AS build
WORKDIR /app

#Install dependencies
COPY package.json .
RUN npm install

#Copy the rest of the application code and build it
COPY . .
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