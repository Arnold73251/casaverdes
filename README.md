# CasaVerDes — site de location

## Démarrer sur Windows 11 avec Visual Studio Code

1. Décompresse `CasaVerDes.zip`.
2. Ouvre Visual Studio Code.
3. Clique sur **File > Open Folder** et sélectionne le dossier `CasaVerDes`.
4. Ouvre **Terminal > New Terminal**.
5. Exécute ces commandes :

```powershell
npm install
npm run dev
```

6. Ouvre l'adresse locale affichée dans le terminal (souvent http://localhost:5173).

Pour préparer la version à publier :

```powershell
npm run build
```

Le site prêt à publier sera dans le dossier `dist`.

## Ajouter les vraies photos

Sur le site, va tout en bas et clique sur **Gestion des photos**. Le code propriétaire de démonstration est `CASAVERDES-CHANGE-ME`.

Tu peux changer ce code dans `App.jsx` (rechercher `CASAVERDES-CHANGE-ME`).

**Important concernant les photos :** cette première version les enregistre dans IndexedDB du navigateur, sur l'appareil utilisé. Elles restent après fermeture du navigateur, mais ne sont pas automatiquement synchronisées avec les téléphones des visiteurs ni avec un autre ordinateur. Pour un vrai site public, il faudra connecter un stockage cloud (par exemple Firebase Storage) et sécuriser l'administration avant de publier.

## Informations à confirmer avant publication

Le texte reçu contient des informations contradictoires :
- capacité retenue : 8 personnes / 4 chambres (confirmé par le propriétaire) ;
- la configuration détaillée décrit 1 lit double et 4 lits simples, soit 6 couchages ;
- la caution est indiquée à 200 € à un endroit et 300 € à un autre ;
- les dates et tarifs mentionnés concernent 2025 et ne doivent pas être considérés comme actuels.

Le site évite donc d'afficher les prix, les dates de disponibilité, la caution et la capacité définitive comme des faits confirmés. Confirmez ces éléments avec le propriétaire avant d'ouvrir les réservations.

## Envoi des demandes

Le formulaire envoie les demandes à nexoradigital343@gmail.com via FormSubmit (réglage dans `config.js`). Au premier envoi de test, clique sur le lien d'activation reçu par e-mail. Ensuite, remplace l'adresse dans `FORM_ENDPOINT` par l'adresse aléatoire fournie par FormSubmit pour ne plus exposer l'e-mail dans le code.

## Photos du site

Les photos par défaut sont dans `la racine du projet` (hero, jardin, cuisine, piscine, domaine, dunes). Pour en changer, remplace le fichier du même nom. Les photos de la piscine, du domaine et des dunes ne sont pas la maison elle-même.          
