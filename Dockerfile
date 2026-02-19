# Use Node.js 20 LTS (most stable for Railway)
FROM node:20-slim

# Install OpenSSL for Prisma
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies (use npm install to ensure devDeps are installed and handle lockfile mismatches)
RUN npm install

# Copy source code
COPY . .

# Generate Prisma client and build
RUN npx prisma generate && npm run build

# Expose port
EXPOSE 3000

# Start command (Railway will override if needed)
CMD ["sh", "-c", "npx prisma db push --accept-data-loss && npm start"]