# ================================
# STAGE 1: Build (Pake Node.js)
# ================================
# Ganti 'node:20-alpine' kalo lu pake versi Node lain
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package.json dan lock file dulu
COPY package.json ./
# Kalo pake yarn, ganti ini jadi 'yarn.lock' dan 'yarn install'
COPY package-lock.json ./ 
RUN npm install

# Copy sisa source code
COPY . .

# Build aplikasi React
# Ini akan menghasilkan folder /app/build
RUN npm run build

# ================================
# STAGE 2: Serve (Pake Nginx)
# ================================
FROM nginx:stable-alpine

# Copy hasil build dari STAGE 1 ke folder Nginx
COPY --from=builder /app/build /usr/share/nginx/html

# Copy file konfigurasi Nginx (lihat poin 2)
# Ini penting buat React Router!
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80 (default Nginx)
EXPOSE 80