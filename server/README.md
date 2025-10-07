# Chat Server

Simple Node/Express backend for the chat app.

Install & run:

```powershell
cd server
npm install
# set env variables (or copy .env.example to .env)
npm run dev
```

Prerequisites:

- MongoDB must be running locally or provide a remote connection string in `.env` as `MONGO_URI`.

On Windows you can install MongoDB Community Server and start it as a service, or use Docker:

```powershell
# start a mongo container (requires Docker Desktop)
docker run -d --name chat-mongo -p 27017:27017 mongo:6
```

APIs:
- POST /api/auth/register
- POST /api/auth/login
- GET /api/users/search?q=...
- POST /api/users/add-friend { friendId }
- GET /api/users/friends
- GET /api/messages/:friendId
- POST /api/messages { to, content }

Socket.IO:
- client should emit `online` with userId after connecting
- server emits `receive_message` when an online user receives a message
