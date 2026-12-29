# Kickombo API image (Fly.io builds it; any Docker host can run it).
# Build: compiles TypeScript and generates the Prisma client. Runtime: production packages only.
FROM node:22-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/package.json /app/tsconfig.json /app/prisma.config.ts ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/build ./build
# Migrations, for `npm run db:deploy` before each release
COPY --from=build /app/src/prisma/schema ./src/prisma/schema
EXPOSE 5500
CMD ["npm", "start"]
