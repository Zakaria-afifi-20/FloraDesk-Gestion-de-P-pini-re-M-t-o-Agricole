#  FloraDesk — Gestion de Pépinière & Météo Agricole

Application web Front-End responsive en **JavaScript Vanilla** permettant de gérer l'inventaire d'une pépinière et de consulter la météo de la ferme selon la ville choisie, grâce à l'API publique **Open-Meteo**.

##  Contexte

La pépinière FloraDesk suivait ses stocks sur papier, avec des erreurs de comptage et des ruptures imprévues. Cette application digitalise la gestion quotidienne et aide à adapter l'arrosage aux conditions météo locales.

##  Fonctionnalités

### Tableau de bord
- Nombre total de références
- Quantité globale d'unités en stock
- Valeur financière totale de l'inventaire (en DH)

### Gestion de l'inventaire (CRUD)
- Chargement initial des plantes depuis `Data.json` (`fetch` + `async / await`)
- Affichage en grille de cartes responsive, sans rechargement de page
- Ajout via un formulaire accessible, validé par **Regex** en temps réel
- Modification avec pré-remplissage du formulaire
- Suppression avec confirmation préalable
- Badge **« Stock critique »** dès que la quantité est ≤ 5

### Recherche, filtre et tri
- Recherche dynamique par nom commun ou scientifique
- Filtre par catégorie
- Tri par nom (A-Z / Z-A), prix (croissant / décroissant) et quantité
- Empty state quand aucun résultat ne correspond

### Météo de la ferme
- Choix ou saisie d'une ville
- Température, vent, précipitations et conseil d'entretien
- Loader et message d'erreur clair (réseau coupé, ville introuvable)

##  Technologies

| Domaine | Outils |
|---|---|
| Structure | HTML5 sémantique |
| Style | CSS3 (Flexbox, Grid, variables CSS) |
| Logique | JavaScript ES6+ (`map`, `filter`, `reduce`, `find`, `sort`) |
| Asynchrone | Fetch API, `async / await`, `try / catch` |
| API | [Open-Meteo](https://open-meteo.com/) (sans clé API) |
| Versioning | Git / GitHub, commits conventionnels |

##  Structure du projet

```
FloraDesk/
├── Js/
│   ├── Data.json    # Données initiales des plantes
│   ├── meteo.js     # Widget météo (API, loader, erreurs, conseils)
│   └── script.js    # State, CRUD, validation, KPIs, recherche/filtre/tri
├── Style/
│   └── style.css    # Styles et responsive
├── index.html
└── README.md
```



