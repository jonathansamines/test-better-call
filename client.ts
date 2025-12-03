// client.ts
import type { router } from "./router" // import router type
import { createClient } from "better-call/client";

const client = createClient<typeof router>({
    baseURL: "http://localhost:3000"
});

const item = await client("@post/item", {
    body: {
        id: "123"
    },
});

console.log(item); // { item: { id: '123' } }