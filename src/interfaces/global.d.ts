interface Card {
  id: number;
  name: string;
  type: string;
  humanReadableCardType: string;
  frameType: string;
  desc: string;
  race: string;
  card_prices: CardPrices;
  archetype?: string;
  banlist_info?: BanlistInfo;
  typeline?: string[];
  atk?: number;
  def?: number;
  level?: number;
  attribute?: string;
  linkval?: number;
  linkmarkers?: string[];
  pend_desc?: string;
  monster_desc?: string;
  scale?: number;
}

interface BanlistInfo {
  ban_tcg?: string;
  ban_ocg?: string;
  ban_goat?: string;
}

interface CardPrices {
  cardmarket_price: string;
  tcgplayer_price: string;
  ebay_price: string;
  amazon_price: string;
  coolstuffinc_price: string;
}

type Deck = Card[];

type APIData = {
  cards: Card[];
  version: string;
};

type Comparator = "equal" | "less" | "greater" | "equal-less" | "equal-greater";
