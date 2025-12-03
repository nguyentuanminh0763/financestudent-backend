# ---- Build stage ----
FROM node:20-alpine AS builder
WORKDIR /app

# Cài deps trước để tận dụng cache
COPY package*.json ./
RUN npm ci

# Copy source & build
COPY . .
# Nếu dùng Prisma: RUN npx prisma generate
RUN npm run build

# ---- Runtime stage ----
FROM node:20-alpine AS runner
WORKDIR /app

# Chỉ mang các thứ cần cho runtime
COPY package*.json ./
RUN npm ci --omit=dev

COPY --from=builder /app/dist ./dist
# Nếu dùng Prisma: COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma

ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000

# Chạy dưới user không phải root (bảo mật hơn)
RUN addgroup -S nest && adduser -S nest -G nest
USER nest

CMD ["node", "dist/main.js"]
