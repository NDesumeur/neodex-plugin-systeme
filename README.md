# Mon PC

L'état de ton PC en un coup d'œil : ce qui le ralentit, et un bouton pour agir. Réunit Système, Réseau, Processus et Démarrage.

*English version: [README.en.md](README.en.md)*

## Résumé

Un boîtier ouvert, dessiné en pixels, vit avec tes mesures : le ventilateur du processeur tourne plus vite quand il travaille, les barrettes se remplissent avec la mémoire, les disques montrent leur place, les paquets filent sur la prise réseau. Clique une pièce pour voir ses mesures.

À côté, ce qui compte, en clair :

| Ce que l'appli repère | Ce qu'elle propose |
|---|---|
| Un programme qui prend le processeur, ou le processeur à fond | Le fermer, ou voir la liste |
| La mémoire presque pleine | Voir les plus gourmands |
| Un disque presque plein | Ouvrir le stockage de Windows |
| Trop de programmes au démarrage | Choisir ceux à couper |
| Le mode économie d'énergie de Windows | Changer le mode |
| L'antivirus ou une mise à jour de Windows au travail | Attendre |
| Un PC trop chaud, une batterie presque vide | Quoi faire |
| Un programme lancé depuis un dossier inhabituel | Le voir |
| Un PC allumé depuis plus d'une semaine | Redémarrer |
| Internet ou la box coupés (si la surveillance est cochée) | Voir les coupures |

## Les autres pages

- **Mesures** : les courbes des 5 dernières minutes (processeur, mémoire, carte graphique NVIDIA, Internet), à survoler ; chaque cœur, les disques, la mémoire par programme et les informations du PC.
- **Programmes** : tout ce qui tourne, regroupé par nom et expliqué en clair. « Fermer » force la fermeture ; les programmes indispensables à Windows sont protégés.
- **Plugins de NeoDex** : ce que prend chaque plugin, et un bouton pour l'arrêter.
- **Au démarrage** : les programmes qui se lancent avec Windows, à activer ou désactiver.
- **Test de connexion** : le trajet de ton PC jusqu'au serveur de jeu (box, DNS, Internet, jeu) et une phrase qui dit où ça coince.
- **Coupures** : la surveillance de ta connexion toutes les 10 secondes, avec un relevé à copier ou en tableur pour ton opérateur.
- **Wi-Fi enregistrés** : les réseaux que ce PC connaît. Un mot de passe n'est lu que quand tu cliques sur « Afficher », et se cache quand tu changes de page.

## Tes données

Rien n'est envoyé ni synchronisé. Les mesures s'arrêtent quand tu quittes l'appli. Le relevé des coupures reste sur ce PC ; celui de l'ancienne appli Réseau est repris au premier lancement.

Sous Linux, seules les pages Résumé, Mesures et Plugins sont là.

## Installer

Dans NeoDex : **NeoStore → Mon PC → Installer**.

Développer un plugin : voir le [SDK NeoDex](https://github.com/NDesumeur/neodex-sdk).
