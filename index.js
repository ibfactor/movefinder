import conf from "./conf.json" with { type: "json" };
import express from "express";

const app = express();

app.use("/assets", express.static("./assets"));

app.use("/api", (await import("./api/main.js")).default);

app.use("/", (await import("./views/index.js")).default);

app.listen(3000, () =>
    console.log("Server running on http://localhost:3000")
);