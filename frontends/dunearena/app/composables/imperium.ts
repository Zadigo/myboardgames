const MAX_HAND_NUMBER = 4

export const useImperiumDeck = createSharedComposable(() => {
  const { data: cards } = useAsyncData('imperium_cards', () => $fetch<ImperiumCard[]>('/api/decks/imperium'), { default: () => [] as ImperiumCard[]})
  const availableCards = useArrayFilter(cards, (card) => {
    return isDefined(card.player_id)
  })
  const firstFour = ref<ImperiumCard[]>([])
  async function getFirstFour() {
    for (let i = 0; i <= MAX_HAND_NUMBER - 1; i++) {
      firstFour.value.push(cards.value[i])
    }
  }
  async function initializeDeck() {
    if (firstFour.value.length === 0 && cards.value.length >= 4) await getFirstFour()
  }
  return {
    cards,
    /**
     * Cards not owned by any player
     */
    availableCards,
    /**
     * Get the first four cards of the Imperium deck
     */
    firstFour,
    /**
     * Get the first four cards of the deck
     */
    getFirstFour,
    /**
     * Initialize the deck with the first four cards
     */
    initializeDeck
  }
})
