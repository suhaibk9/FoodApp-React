const ITEM_CATEGORY = 'itemCards';
const NESTED_CATEGORY = 'categories';

const toItems = (itemCards) =>
  (itemCards || []).map((entry) => entry?.card?.info).filter((info) => info?.id);

// The API moves its cards around from time to time, so every card is found by
// what it contains, never by its position.
const parseMenu = (response) => {
  const cards = response?.data?.cards || [];
  const info = cards.find((entry) => entry?.card?.card?.info)?.card.card.info;
  const title = cards.find((entry) => entry?.card?.card?.text)?.card.card.text;
  const menuCards =
    cards.find((entry) => entry?.groupedCard)?.groupedCard.cardGroupMap?.REGULAR
      ?.cards || [];

  if (!info && !title && menuCards.length === 0) {
    throw new Error('The menu came back in a format this app does not know.');
  }

  const bodies = menuCards.map((entry) => entry?.card?.card || {});
  const addressCard = bodies.find((body) => body.completeAddress);

  const sections = bodies
    .map((body) => {
      if (body[ITEM_CATEGORY]) {
        return {
          title: body.title,
          groups: [{ title: null, items: toItems(body[ITEM_CATEGORY]) }],
        };
      }
      if (Array.isArray(body[NESTED_CATEGORY])) {
        return {
          title: body.title,
          groups: body[NESTED_CATEGORY].map((group) => ({
            title: group.title,
            items: toItems(group.itemCards),
          })).filter((group) => group.items.length > 0),
        };
      }
      return null;
    })
    .filter((section) => section?.groups.some((group) => group.items.length));

  return {
    restaurant: {
      name: info?.name || addressCard?.name || title || 'Restaurant',
      address: addressCard?.completeAddress || '',
      area: info?.areaName || addressCard?.area || '',
      cuisines: info?.cuisines || [],
      rating: info?.avgRating,
      ratingCount: info?.totalRatingsString,
      costForTwo: info?.costForTwoMessage,
    },
    sections,
  };
};

// The API leaves inStock out altogether when an item is sold out.
export const isInStock = (item) => item.inStock === 1;

export default parseMenu;
