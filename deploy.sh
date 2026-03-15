#!/bin/bash
# Automated Deployment Script for Todo App
echo "Stopping old containers..."
docker stop my-todo-app || true
docker rm my-todo-app || true

echo "Building new image..."
docker build -t todo-app-v1 .

echo "Running container with persistent volume..."
docker run -d -p 8080:3000 --name my-todo-app -v todo-data:/etc/todos todo-app-v1
echo "Deployment successful!"
