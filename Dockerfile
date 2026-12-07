# ---- Stage 1: build the production bundle ----
FROM node:22-alpine AS build
WORKDIR /kopparthi_jashwanth_final_site
COPY package*.json .npmrc ./
RUN npm ci
COPY . .
RUN npm run build

# ---- Stage 2: serve the production build on port 5575 ----
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /kopparthi_jashwanth_final_site/build /usr/share/nginx/html
EXPOSE 5575
CMD ["nginx", "-g", "daemon off;"]
