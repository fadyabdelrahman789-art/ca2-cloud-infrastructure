# Use official Node.js runtime as base image
FROM node:18-alpine
# Set working directory inside container
WORKDIR /app
# Copy package files
COPY package*.json ./
# Install dependencies
RUN npm install
# Copy application files
COPY . .
# Expose port 3000
EXPOSE 3000
# Create directory for persistent data
RUN mkdir -p /etc/todos
# Start the application
CMD ["npm", "start"]
