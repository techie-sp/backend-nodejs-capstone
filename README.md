# SecondChance

Platform for giving away household items for free. Node.js + Express + MongoDB backend, static frontend in `public/`.

## Run locally
```bash
cp .env.example .env      # set MONGO_URL and JWT_SECRET
npm install
npm run import            # loads 16 items into MongoDB
npm start                 # http://localhost:3060
```

## API
| Method | Path | Purpose |
|---|---|---|
| GET | /api/secondchance/items | List items |
| GET | /api/secondchance/items/:id | Item detail |
| POST | /api/secondchance/items | Add item (multipart, field `file`) |
| PUT | /api/secondchance/items/:id | Update item |
| DELETE | /api/secondchance/items/:id | Delete item |
| GET | /api/secondchance/search | Filter by name, category, condition, age_years |
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Log in |
| PUT | /api/auth/update | Update user (header `email`) |
| POST | /sentiment | Sentiment of a sentence |

## Docker
```bash
docker build -t secondchance .
docker run -p 3060:3060 --env-file .env secondchance
```
