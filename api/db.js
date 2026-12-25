import { Valkeyrie } from "valkeyrie";

const db = await Valkeyrie.open("./users.db");
const posts_db = await Valkeyrie.open("./posts.db");

export { posts_db, db as default };
