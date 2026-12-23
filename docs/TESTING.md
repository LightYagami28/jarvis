# Test

Gli script disponibili sono definiti in `package.json`. Con Node.js e npm installati, dalla radice del repository:

```sh
npm ci
npm run lint
npm run check
npm run build
npm test
```

La CI è il riferimento per l'ordine effettivo e le opzioni dei controlli. La pipeline GitLab (`.gitlab-ci.yml`) installa le dipendenze in modo riproducibile, esegue lint, audit npm, test e build; consultare quel file per lo stato corrente.
