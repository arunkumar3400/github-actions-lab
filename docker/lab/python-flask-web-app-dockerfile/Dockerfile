# Base image
FROM python:3.10-slim

# Metadata
LABEL maintainer="rj@devops.com"

# Set working directory
WORKDIR /app

# Copy dependency list and install
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Expose port for Flask app
EXPOSE 8080

# 7️Run Flask app via Gunicorn
#   - 'app:app' → app.py file and Flask instance name
#   - '--bind 0.0.0.0:8080' → listen on all interfaces, port 8080
CMD ["gunicorn", "--workers", "3", "--bind", "0.0.0.0:8080", "app:app"]
