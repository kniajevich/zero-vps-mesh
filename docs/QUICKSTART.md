# Quickstart

## 1. Verify repository scripts and tests
```sh
sh bootstrap/verify-bundle.sh
```

## 2. Generate node identity
```sh
node cli/node-cli.mjs keygen node-a.json
```

## 3. Emit signed HELLO beacon
```sh
node cli/node-cli.mjs hello node-a.json
```

Keep private key files out of git (add `*.json` secrets or local state dirs to `.gitignore` before committing local keys).
