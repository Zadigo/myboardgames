import jsonImperium from '~~/public/cards/imperium.json'
import type { ImperiumCard } from '#shared/types/cards'

export default defineEventHandler(() => {
  const cards: ImperiumCard[] = []
  jsonImperium.forEach((card) => {
    card.id = crypto.randomUUID()
    if (card.quantity == 1) {
      cards.push(card)
    } else {
      for (let i = 0; i < card.quantity; i++) {
        cards.push(card)
      }
    }
  })

  return cards
})
