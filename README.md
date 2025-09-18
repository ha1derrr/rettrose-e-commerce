# 📝 Notes on `dbConnect` Code

## 1. Purpose

- `dbConnect` is a helper function to connect to **MongoDB Atlas** using **Mongoose**.
- It avoids creating **multiple connections** every time the function is called.
- Uses **caching** with `global.mongoose` to reuse a single connection.

---

## 2. `global` in Node.js

- `global` is like `window` in the browser → a top-level object available everywhere in a Node process.
- Data stored in `global` lives as long as the **same Node process** keeps running.
- Here we use it to store `global.mongoose` (so we don’t lose the connection object between hot reloads or multiple imports).

---

## 3. `cached` object

```js
cached = global.mongoose = { conn: null, promise: null };
```
