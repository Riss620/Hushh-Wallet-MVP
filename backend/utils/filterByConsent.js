function filterByConsent(card) {
  const { consent, data } = card;

  if (consent === "basic") {
    return { type: card.type, consent, data: {} };
  }

  if (consent === "standard") {
    const filtered = {};
    for (const key in data) {
      if (typeof data[key] !== "object") filtered[key] = data[key];
    }
    return { type: card.type, consent, data: filtered };
  }

  return { type: card.type, consent, data };
}

module.exports = { filterByConsent };
