# Journal de la séance 1 : HTML, CSS et Bootstrap

| | |
|---|---|
| **Numéro ETU** | ETU003377|
| **Nom et prénom** | RAZAFINJATOVO Mialy Soa Lucia|
| **Date** | 23/12/2026|
| **Durée réelle** | 5h|
| **Dépôt public** | https://github.com/mialysoarzf/m1-pret-materiel|
| **Chemin de ce journal** | `journal/seance-01/journal-seance-01.md` |
| **Dernier commit** |  Rendu seance 1|

---

## 1. Avant de commencer (3 min)

Auto-évaluation de départ : cochez le niveau perçu, de 1 (jamais fait) à 4 (je pourrais l'enseigner).

| Compétence | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Structure d'une page HTML | ☐ | x | ☐ | ☐ |
| Formulaire HTML | ☐ | x | ☐ | ☐ |
| CSS (sélecteurs, boîte, priorité) | ☐ | x | ☐ | ☐ |
| Grille Bootstrap | ☐ | x | ☐ | ☐ |
| Tests responsive | x  | ☐ | ☐ | ☐ |

---

## 2. Journal des étapes

Une ligne par étape, remplie pendant le travail.

| Heure | Partie | Actions réalisées | Difficulté rencontrée | Solution trouvée |
|---|---|---|---|---|
| 6h30| 1 |Completer les blocs manquantes |Essayer de m'en souvenir, et me rappeler des usages | J'ai cree des documentations intuitives et me suis documenter ensuite|
| 7h20| 2 | Completer et tester|Faute de nommenclature (sur l'input type email) |Ajouter le "e" des minutes plus tard apres le test |
|7h50 | 3 |Apres avoir vu sur bootstrap essayer petit a petit de faire ce qui a ete demande |Structuration | Documentation|
| 9h30 | 4 | Inspection et chercher le mode mobile | Sur les taille de l'ecran je ne savais pas si c'etait vraiment celui dmd | Suivi mon instinct et corriger selon ca|
| 10h| 5 |Ajouter les contenus de l'HTML brique par brique puis avoir constate que ce genre de donnee necessitait javascript donc j'ai cree un fichier js pour les donnees et l'affichage selon l'equipement choisi |Notion javascript a reviser | Se documenter|
|10h30 | 6 | Uniformiser toute les couleurs de maniere statique| Le design qui voulait pas changer faute du cache | Suppression cache et actualisation|

### Questions posées par le TP

**Partie 1 : à quoi sert `meta viewport` ? Pourquoi séparer `thead` et `tbody` ?**

> Réponse : Il sert a controle la dimesion de la page et la mise en ecart des ecrans(utile pour le "responsive design"). On les separe parce que ca facilite le style et l'impression de la page, rends l'HTML sementique.

**Partie 2 : quelle différence entre `id` et `name` ? Laquelle servira à PHP ?**

> Réponse : La difference est que "id" est utilise pour identifier un element de maniere unique dans la page HTML et 'name' juste pour nommer la donnee qui sera envoyer au formulaire .

**Partie 4 : à quelle largeur la navigation se replie-t-elle ? Quelle classe commande ce seuil ?**

> Réponse : Avec navbar-expand-md, la navigation se replie en dessous de 768 px (et se déplie à partir de 768 px). La classe qui commande ce seuil est navbar-expand-{breakpoint} c-a-d sm,lg,md,xl,xxl

---

## 3. Journal IA

Un bloc par échange. Si aucune IA n'est utilisée, écrivez « aucun usage » et passez à la section suivante.

### Échange n° 1

- **Partie / niveau** :1
- **Essai seul avant le prompt** (durée, résultat) : 20 min, sans erreur lorsque j'ai complete le fichier(je sentais que je maitrisais pas exactement ou que c'etait pas ancree dans ma memoire donc je me suis documente une fois l'essai solo fini)
- **Prompt envoyé** : <!DOCTYPE html>
Peux tu m'indiquer l'utilite de chacun de ses elements ainsi que en quoi est ce que je dois l'utiliser et pourquoi le faire, donne moi son utilite specifique et mets tes explications dans un .md
- **Réponse retenue** (résumé) : Explication de chaque element de l'entete d'un code html et de son usage clair et la raison de pourquoi c'est toujours la
- **Réponse rejetée ou modifiée**, avec la raison : aucune
- **Vérification effectuée** (documentation, test dans le navigateur, validateur) : me rappeler de pourquoi exactement je dois ecrire ceci et cela, aucun usage, aucun usage
- **Apprentissage** (une phrase, avec vos mots) : J'ai appris que la langue etait a definir et que ca avait un sens, ainsi j'ai compris pourquoi on utilise UTF-8 (pour que la page accepte les caracteres specifiques comme les accents), que le meta-viewreport servait a maintenir le site l'affichage du site selon chaque ecran peu importe sa dimension, 

### Échange n° 2

- **Partie / niveau** :2
- **Essai seul avant le prompt** :7min, sans erreur toujours
- **Prompt envoyé** :Explique moi bien la difference entre thead et tbody et pourquoi on doit les separes je veux comprendre
- **Réponse retenue** : Séparer <thead> et <tbody> dans un tableau HTML sert à donner du sens à la structure (sémantique), faciliter le style et l'impression, et rendre le code plus maintenable, <thead> (Table Head) : C'est uniquement l'en-tête d'un tableau (<table>).<tbody> (Table Body) : C'est uniquement le corps d'un tableau, qui regroupe les lignes de données.
- **Réponse rejetée ou modifiée** : Aucune
- **Vérification effectuée** : -
- **Apprentissage** : Notion de structuration html

*(Dupliquez le bloc autant de fois que nécessaire.)*

---

## 4. Erreurs et corrections

| Symptôme ou message | Cause trouvée | Correction | Comment l'éviter |
|---|---|---|---|
| Couleurs ITU non appliquées dans `style.css` | cache navigateur |  recharger avec `Ctrl+F5` et supprimer les donnees de navigation | Relire la première ligne du CSS et tester avec une règle témoin en F12 |
| Rendu/alignement du bouton « Emprunter » et fautes dans `detail.js` | `<button>` contenant `<a>`, balises `<spam>` / `bagde` | Utiliser `<a class="btn ...">` avec `?equipement=...` et corriger `<span>` / `badge` | Vérifier la console F12 et le validateur HTML |
---

## 5. Défi de niveau 3 (si réalisé)

- **Défi choisi** (A, B, C ou D) :B
- **Démarche suivie** : Uniformiser les btn-primary de maniere general et statique
- **Résultat** (captures dans `journal/seance-01/captures/`) :Toutes les couleurs primaire de bootstrap presente dans la page suivent les couleurs d'ITU
- **Limites constatées** : Il sauvegarde le cache et les changements ne voulaient pas apparaitre

Pour le défi C (Tailwind), complétez la comparaison :

| Critère | Bootstrap | Tailwind |
|---|---|---|
| Nombre de classes sur la page liste | | |
| Lisibilité du HTML | | |
| Rapidité pour obtenir un premier résultat | | |
| Liberté de personnalisation | | |

---

## 6. Auto-évaluation finale (sans IA, de mémoire)

**1. Quatre balises sémantiques de structure et leur rôle**

> Ce sont: header(en-tête de page ou de section (titre, logo, navigation)),nav(bloc de liens de navigation principaux),main(contenu central unique de la page),pied de page (mentions, copyright, liens secondaires).

col-md-6 :

À 500 px (< md, 768 px) : occupe 100 % de la largeur (12 colonnes, empilé).

À 900 px (≥ md) : occupe 50 % de la largeur (6 colonnes sur 12, côte à côte).

container vs container-fluid : container a une largeur maximale adaptative selon les breakpoints et se centre ; container-fluid fait 100 % de la largeur disponible à tous les formats.

Priorité entre style.css et Bootstrap : à sélectivité égale, celui qui est chargé en dernier l'emporte (ordre dans le HTML) ; si la sélectivité diffère, la règle la plus spécifique (ou !important) gagne.

Intérêt et coût d'un framework CSS : gain de rapidité, cohérence visuelle et responsive clés en main ; coût en poids téléchargé, classes verbeuses dans le HTML et temps d'adaptation pour personnaliser finement.

**2. Pourquoi associer `label` et champ avec `for` et `id` ?**

> Elle relie explicitement l'étiquette au champ pour les lecteurs d'écran et l'ergonomie.

**3. Effet de `col-md-6` à 500 px, puis à 900 px**

> À 500 px (< md, 768 px) : occupe 100 % de la largeur (12 colonnes, empilé). Et a 900 px (≥ md) elle occupe 50 % de la largeur (6 colonnes sur 12, côte à côte).

**4. Différence entre `container` et `container-fluid`**

> container a une largeur maximale adaptative selon les breakpoints et se centre ; container-fluid fait 100 % de la largeur disponible à tous les formats

**5. Priorité entre `style.css` et Bootstrap pour une même propriété**

> à sélectivité égale, celui qui est chargé en dernier l'emporte (ordre dans le HTML) ; si la sélectivité diffère, la règle la plus spécifique gagne.

**6. Intérêt et coût d'un framework CSS**

> Intérêt et coût d'un framework CSS : gain de rapidité, cohérence visuelle et responsive clés en main ; coût en poids téléchargé, classes verbeuses dans le HTML et temps d'adaptation pour personnaliser finement.

---

## 7. Bilan

- **Une notion maintenant claire** : Le lien entre id/name, le passage de paramètre ?ref= et le filtrage côté client pour afficher l'historique des prêts.
- **Une notion encore floue** : La cascade exacte des variables --bs-* sur les composants compilés de Bootstrap 5.3 et l'impact du cache.
- **Une ligne de code que je ne saurais pas expliquer** (fichier, ligne) : 
- **Part du travail assistée par l'IA** (estimation en %) : 45
- **Question à poser en début de séance 2** : Comment structurer proprement la requête SQL/PHP équivalente au filtrage equip_id === ref et gérer la validation côté serveur ?


### Niveau perçu après la séance

| Compétence | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Structure d'une page HTML | ☐ | ☐ | x | ☐ |
| Formulaire HTML | ☐ | ☐ | x | ☐ |
| CSS (sélecteurs, boîte, priorité) | ☐ | x | ☐ | ☐ |
| Grille Bootstrap | ☐ | ☐ | x | ☐ |
| Tests responsive | ☐ | ☐ | x | ☐ |

---

## 8. Liste de contrôle avant rendu

- [ ] Pages validées sans erreur
- [ ] Numéro ETU renseigné en tête de journal
- [ ] Journal placé dans `journal/seance-01/` du dépôt public
- [ ] Captures à 360, 768 et 1280 px dans `journal/seance-01/captures/`
- [ ] Sources placées dans `seance-01/`, commits poussés
- [ ] Tag `seance-01` créé et poussé
