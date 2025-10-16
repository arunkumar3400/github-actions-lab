# Use official Node.js LTS base image
FROM node:18-alpine

# Set working directory inside container
WORKDIR /usr/src/app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm install --only=production

# Copy application code
COPY . .

# Expose application port
EXPOSE 8080

# Start the app
CMD ["npm", "start"]
