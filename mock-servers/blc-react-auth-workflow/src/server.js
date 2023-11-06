import { createServer } from "http";
import cors from "cors";

// Configure cors middleware
const corsOptions = {
  origin: "http://localhost:3000, https://localhost:3000", // Allow requests from localhost:3000
  methods: "POST, GET",
};
const corsMiddleware = cors(corsOptions);

const server = createServer((req, res) => {
  corsMiddleware(req, res, () => {
    if (req.method === "POST" && req.url === "/security/login") {
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json");
      res.end(
        JSON.stringify({
          status: 200,
          response: {
            token: "token-123",
            adminRoleId: "admin-role-id-123",
            id_token: "id_token-123",
            sessionToken: "session-token-123",
            access_token: "access-token-123",
          },
        })
      );
    } else {
      res.statusCode = 404;
      res.end("Not Found");
    }
  });
});

server.listen(3001, () => {
  console.log("Server listening on port 3001");
});
