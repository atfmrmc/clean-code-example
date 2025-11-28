# Explication

Pour respecter les principes du **Clean Code** (SOLID, DRY, KISS), j'ai procédé aux changements suivants :

1.  **Single Responsibility Principle (SRP)** :
    *   Passé d'une fonction monolithique `articleManager` en plusieurs modules dédiés : `ArticleFactory` (création), `Sorter` (tri), `Stats` (calculs), et `Logger` (affichage).

2.  **Fluent Interface** :
    *   J'ai transformé `ArticleManager` en une classe utilisant (ex: `manager.findByCategory(...).sort(...).execute()`). Cela rend le code client plus lisible et expressif.

3.  **DRY (Don't Repeat Yourself)** :
    *   La logique de tri et de calcul de statistiques est centralisée dans des utilitaires réutilisables, évitant la duplication si ces opérations sont nécessaires ailleurs.

4.  **KISS (Keep It Simple, Stupid)** :
    *   Les fonctions utilitaires (`sort`, `calculateStats`) sont pures et simples, faciles à tester isolément.
    *   J'ai évité la complexité inutile (pas de framework lourd pour l'instant, juste du JS standard).

5.  **Tests** :
    *   J'ai ajouté une suite de tests unitaires pour garantir la non-régression et valider le comportement de chaque brique.
