import { Valkeyrie } from "valkeyrie";

const db = await Valkeyrie.open("./users.db");

export default db;