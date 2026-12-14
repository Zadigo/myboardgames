export type SplendorCard = {
  id: string
  selected: boolean
}

class CardSelection<C extends SplendorCard = SplendorCard> {
  cardSelected: Ref<SplendorCard | undefined> =ref()
  rowSelection: Ref<number | undefined> = ref()
  columnSelection: Ref<number | undefined> = ref()

  tierOneCards: Ref<C[]> = ref([])
  tierTwoCards: Ref<C[]> = ref([])
  tierThreeCards: Ref<C[]> = ref([])

  constructor() {
    this.tierOneCards.value = [
      { id: '1', selected: false },
      { id: '2', selected: false },
      { id: '3', selected: false },
      { id: '4', selected: false },  
    ]

    this.tierTwoCards.value = [
      { id: '1', selected: false },
      { id: '2', selected: false },
      { id: '3', selected: false },
      { id: '4', selected: false },
    ]

    this.tierThreeCards.value = [
      { id: '1', selected: false },
      { id: '2', selected: false },
      { id: '3', selected: false },
      { id: '4', selected: false },
    ]
  }

  get currentSelection(): Ref<number | undefined> {
    return this.columnSelection
  }

  cards(tier: number): C[] {
    if (tier == 1) return toValue(this.tierOneCards)
    if (tier == 2) return toValue(this.tierTwoCards)
    return toValue(this.tierThreeCards)
  }

  selectCard(card: SplendorCard, fn?: (card: SplendorCard) => void) {
    this.cardSelected.value = card
    [this.tierOneCards, this.tierTwoCards, this.tierThreeCards].forEach((items) => {
      items.value.forEach((card) => {
        card.selected = false
      })
    })

    if (this.cardSelected === card) {
      car.selected = false
    } else {
      card.selected = !card.selected
    }
    fn?.(card)
  }
}


export const useSplendorGame = createSharedComposable(() => {
  const cardSelection = new CardSelection()

  return {
    cardSelection
  }
})
