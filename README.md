# react-native-dev-proxy
> Make `http://localhost` **just work** in React Native — Android emulator, iOS simulator, real devices.

[![npm](https://img.shields.io/npm/v/react-native-dev-proxy.svg)](https://npmjs.com/package/react-native-dev-proxy)
[![license](https://img.shields.io/badge/license-MIT-informational.svg)](#license)
[![types](https://img.shields.io/badge/types-TypeScript-blue.svg)](#)

## Why?
Every RN dev hits "Axios Network Error".  
This tool fixes that by auto-detecting the environment and rewriting your API URLs.  
It also patches Android/iOS debug configs for cleartext HTTP and optional HTTPS tunneling.

## Features
- 🔍 Auto detect environment  
- 🔁 Auto rewrite `localhost`  
- 🧩 Drop-in Axios + fetch wrappers  
- 🛠️ CLI patch for debug builds  
- 🖥️ Optional proxy dashboard  
- 🧪 TypeScript + friendly logs  

## Install
```bash
npm i -D react-native-dev-proxy
npx rn-dev-proxy patch
```

## Usage
### Axios
```ts
import axios from 'axios';
import { withDevProxy } from 'react-native-dev-proxy';

const api = withDevProxy(
  axios.create({ baseURL: 'http://localhost:8000' }),
  { strategy: 'auto', log: true }
);

const res = await api.get('/api/ping');
console.log(res.data);
```

### fetch
```ts
import { makeFetch } from 'react-native-dev-proxy';

const fetchApi = makeFetch({ baseURL: 'http://localhost:8000', log: true });
const res = await fetchApi('/api/ping');
const data = await res.json();
```

## CLI
```bash
npx rn-dev-proxy patch   # apply Android/iOS debug config fixes
npx rn-dev-proxy start   # start proxy dashboard (http://localhost:9090)
```

## Diagram
```
React Native App
  ↓ (Axios/Fetch to localhost)
[react-native-dev-proxy]
  ├─ Android → 10.0.2.2
  ├─ iOS → 127.0.0.1
  └─ Device → 192.168.x.x
  ↓
Local Server (http://localhost:8000)
```

## Troubleshooting
- Make sure backend binds to `0.0.0.0`
- Disable firewall for dev port
- Use tunnel mode if device can't reach LAN
- Keep package out of production builds

## License
MIT © YourName