import type * as Party from "partykit/server";

export default class WhiteboardServer implements Party.Server {
  constructor(readonly room: Party.Room) {}

  onConnect(conn: Party.Connection, ctx: Party.ConnectionContext) {
    // Send the new user all current connections
    const users = [...this.room.getConnections()].map((c) => ({
      id: c.id,
      name: `User ${c.id.slice(0, 4)}`,
    }));

    conn.send(
      JSON.stringify({
        type: "init",
        users,
        userId: conn.id,
      })
    );

    // Notify all users that someone joined
    this.room.broadcast(
      JSON.stringify({
        type: "user-joined",
        userId: conn.id,
        name: `User ${conn.id.slice(0, 4)}`,
      }),
      [conn.id]
    );
  }

  onMessage(message: string, sender: Party.Connection) {
    // Broadcast the message to all other connections
    this.room.broadcast(message, [sender.id]);
  }

  onClose(conn: Party.Connection) {
    // Notify all users that someone left
    this.room.broadcast(
      JSON.stringify({
        type: "user-left",
        userId: conn.id,
      })
    );
  }
}

WhiteboardServer satisfies Party.Worker;
