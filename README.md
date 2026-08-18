# QuByt AI

Marketing site for QuByt AI. Pure static React app — no backend, no database.

## Stack

- React 19 (Create React App / CRACO)
- Contact form: [Web3Forms](https://web3forms.com) (free, no backend)
- Deploy: Railway (nginx static container)

## Local development

```bash
cd frontend
yarn install
yarn start
```

App runs on http://localhost:3000.

## Deploy

See [RAILWAY_DEPLOYMENT.md](RAILWAY_DEPLOYMENT.md).

## Contact form

Submissions go to the email registered with the Web3Forms access key (currently
hardcoded in [frontend/src/components/ContactUs.js](frontend/src/components/ContactUs.js)).
To change recipient or key, log in at web3forms.com and update the key in that file.
