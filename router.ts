// router.ts
import { createRouter } from "better-call";
import { createItem } from "./endpoint";

export const router = createRouter({
    createItem
})

Bun.serve({
    fetch: router.handler
})