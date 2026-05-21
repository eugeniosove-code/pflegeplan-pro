# 🩺 PflegePlan Pro — Guide de mise en ligne
## Pour infirmier non-développeur — Étapes simples

---

## ✅ CE QUE TU VAS FAIRE (résumé)
1. Obtenir une clé API Anthropic (pour l'IA Eugenio) — 5 min
2. Créer un compte GitHub gratuit — 3 min
3. Uploader les fichiers sur GitHub — 5 min
4. Connecter GitHub à Vercel — 3 min
5. 🎉 Ton app est en ligne !

---

## ÉTAPE 1 — Obtenir ta clé API Anthropic

1. Va sur 👉 https://console.anthropic.com
2. Clique **"Sign up"** et crée un compte (email + mot de passe)
3. Une fois connecté, clique sur **"API Keys"** dans le menu gauche
4. Clique **"Create Key"**
5. Donne un nom : **pflegeplan**
6. COPIE la clé (elle ressemble à : sk-ant-api03-xxxxx...)
   ⚠️ IMPORTANT : sauvegarde-la dans un bloc-notes, tu ne pourras plus la revoir !

---

## ÉTAPE 2 — Créer un compte GitHub

1. Va sur 👉 https://github.com
2. Clique **"Sign up"**
3. Entre ton email, un mot de passe, un nom d'utilisateur
4. Confirme ton email

---

## ÉTAPE 3 — Uploader les fichiers sur GitHub

1. Une fois connecté sur GitHub, clique le **"+"** en haut à droite
2. Clique **"New repository"**
3. Nom du repository : **pflegeplan-pro**
4. Laisse tout par défaut, clique **"Create repository"**
5. Sur la page qui s'ouvre, clique **"uploading an existing file"**
6. Glisse-dépose le dossier **pflegeplan-pro** complet (tous les fichiers)
7. En bas, clique **"Commit changes"**

---

## ÉTAPE 4 — Déployer sur Vercel

1. Va sur 👉 https://vercel.com et connecte-toi avec ton compte
2. Clique **"Add New Project"**
3. Clique **"Import"** à côté de **pflegeplan-pro**
4. 🔑 IMPORTANT — Avant de cliquer Deploy, cherche **"Environment Variables"**
   - Name : **REACT_APP_ANTHROPIC_KEY**
   - Value : **ta clé API** (colle-la ici)
   - Clique **"Add"**
5. Clique **"Deploy"** 🚀

---

## ÉTAPE 5 — C'est en ligne ! 🎉

Après 2-3 minutes, Vercel te donne une URL comme :
**https://pflegeplan-pro.vercel.app**

→ Partage cette URL avec tes collègues Azubis !
→ Fonctionne sur téléphone, tablette et ordinateur

---

## ❓ En cas de problème

- Si tu vois "Build Failed" → vérifie que tu as bien ajouté la variable REACT_APP_ANTHROPIC_KEY
- Si l'IA ne répond pas → vérifie ta clé API sur console.anthropic.com
- Pour toute question : reviens dans cette conversation Claude !
