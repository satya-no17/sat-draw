export const rooms= {}

export const ROUND_TIME = 90

/** Strip non-serializable timer handles (and optionally the secret word) before emitting over Socket.IO. */
export function serializeRoom(room, includeWord = true) {
    const { roundTimer, nextTurnTimer, ...safeRoom } = room;
    if (!includeWord) {
        safeRoom.currentWord = undefined;
    }
    return safeRoom;
}
