import { initBotId } from "botid/client/core";

initBotId({
  protect: [
    { path: "/api/wall", method: "POST" },
    { path: "/api/contact", method: "POST" },
  ],
});
