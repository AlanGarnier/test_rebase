# 🐳 Utilisation de l'image officielle Node.js en base
FROM node:22-alpine

# 📁 Définition du répertoire de travail
WORKDIR /usr/src/app

# 📦 Copie des fichiers de dépendances
COPY package*.json ./

# 🔧 Installation des dépendances de production
RUN npm ci --only=production

# 📂 Copie du reste du code source
COPY . .

# 🛠️ Build de l'application NestJS
RUN npm run build

# 🌐 Exposition du port utilisé par l'application
EXPOSE 8080

# 🚀 Démarrage de l'application :
# Les variables d'env seront injectées soit :
# - via --env-file en local
# - soit via --set-secrets sur Cloud Run
CMD ["npm", "run", "start:prod"]