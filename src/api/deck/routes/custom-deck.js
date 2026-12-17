"use strict";

module.exports = {
  routes: [
    {
      method: "GET",
      path: "/decks/user/:userId",
      handler: "deck.findUserDeck",
      config: {
        policies: [],
      },
    },
  ],
};
