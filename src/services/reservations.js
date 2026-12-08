/**
 * Rezerwuje książkę dla zalogowanego użytkownika (transakcja Firestore z blokadą dostępności).
 * @param {string} bookId
 * @returns {Promise<object>} utworzona rezerwacja
 */
export async function reserveBook(bookId) {
  throw new Error("reserveBook: not implemented");
}

/**
 * Anuluje rezerwację zalogowanego użytkownika.
 * @param {string} reservationId
 * @returns {Promise<void>}
 */
export async function cancelReservation(reservationId) {
  throw new Error("cancelReservation: not implemented");
}

/**
 * Zwraca rezerwacje zalogowanego użytkownika.
 * @returns {Promise<Array<object>>}
 */
export async function getMyReservations() {
  throw new Error("getMyReservations: not implemented");
}
