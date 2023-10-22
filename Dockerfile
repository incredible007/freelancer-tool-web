FROM node:21-alpine as build
LABEL authors="Andrew"
WORKDIR /opt/app
ADD *.json ./
ADD .npmrc ./npmrc
RUN npm install
ADD . .
RUN npx prisma generate
RUN npm run build

FROM node:21-alpine
WORKDIR /opt/app
ADD package.json ./
COPY --from=build /opt/app/.npmrc ./npmrc
RUN npm install --production
COPY --from=build /opt/app/.next ./.next
COPY --from=build /opt/app/public ./public
COPY --from=build /opt/app/prisma ./prisma
RUN npx prisma generate

CMD ["npm", "start"]