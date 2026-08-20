/* @ds-bundle: {"format":3,"namespace":"DesignSystem_e04202","components":[],"sourceHashes":{"ui_kits/website/App.jsx":"b5f215699cb7","ui_kits/website/BestsellersGrid.jsx":"d5f40a71bd2b","ui_kits/website/CartDrawer.jsx":"58b987a166be","ui_kits/website/CategoryStrip.jsx":"a318a46525a7","ui_kits/website/Footer.jsx":"cbfa36354335","ui_kits/website/Header.jsx":"646a3df5b682","ui_kits/website/Hero.jsx":"68b60002129b","ui_kits/website/Icons.jsx":"62c5753a3909","ui_kits/website/ProductCard.jsx":"c4c2dce62659","ui_kits/website/ProductDetail.jsx":"eab54406111a","ui_kits/website/SplitFeature.jsx":"6e11ad53b8ea","ui_kits/website/StoryRectangle.jsx":"777df6bbe328"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DesignSystem_e04202 = window.DesignSystem_e04202 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// ui_kits/website/App.jsx
try { (() => {
// App — the host component for the Wigiwama website UI kit.
// Two routes: home and product detail. Plus a cart drawer.
function App() {
  const [view, setView] = React.useState({
    name: 'home'
  });
  const [cart, setCart] = React.useState([]);
  const [cartOpen, setCartOpen] = React.useState(false);
  const openProduct = product => {
    setView({
      name: 'product',
      product
    });
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
  };
  const goHome = () => {
    setView({
      name: 'home'
    });
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
  };
  const addToCart = product => {
    setCart(prev => {
      const existing = prev.find(l => l.id === product.id);
      if (existing) {
        return prev.map(l => l.id === product.id ? {
          ...l,
          qty: l.qty + 1
        } : l);
      }
      return [...prev, {
        id: product.id,
        name: product.name,
        price: product.price,
        photo: product.photo,
        qty: 1
      }];
    });
    setCartOpen(true);
  };
  const changeQty = (id, qty) => {
    setCart(prev => qty <= 0 ? prev.filter(l => l.id !== id) : prev.map(l => l.id === id ? {
      ...l,
      qty
    } : l));
  };
  const cartCount = cart.reduce((s, l) => s + l.qty, 0);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Header, {
    cartCount: cartCount,
    onLogo: goHome,
    onCart: () => setCartOpen(true)
  }), view.name === 'home' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(CategoryStrip, null), /*#__PURE__*/React.createElement(BestsellersGrid, {
    onOpenProduct: openProduct
  }), /*#__PURE__*/React.createElement(SplitFeature, null), /*#__PURE__*/React.createElement(SplitFeature, {
    eyebrow: "Modular Playsets",
    headline: "Build It,\nClimb It,\nKnock It Down",
    body: "Soft modular blocks that become a castle, a temple, a den \u2014 then a sofa again. Endless configurations from a handful of cosy corduroy shapes.",
    cta: "Shop playsets",
    photo: "../../assets/photos/lifestyle-playset-pastel-build.jpg",
    panelColor: "amber",
    reverse: false
  }), /*#__PURE__*/React.createElement(StoryRectangle, null), /*#__PURE__*/React.createElement(SplitFeature, {
    eyebrow: "Our Story",
    headline: "Handmade\nwith Love\nand Care",
    body: "Established in 2016 in Riga, Latvia, we are proud to supply the largest retailers in Europe with products handmade in our factory.",
    cta: "Read the story",
    photo: "../../assets/photos/factory-cutting.jpg",
    panelColor: "dark",
    reverse: true
  })), view.name === 'product' && /*#__PURE__*/React.createElement(ProductDetail, {
    product: view.product,
    onBack: goHome,
    onAddToCart: addToCart
  }), /*#__PURE__*/React.createElement(Footer, null), /*#__PURE__*/React.createElement(CartDrawer, {
    open: cartOpen,
    lines: cart,
    onClose: () => setCartOpen(false),
    onChangeQty: changeQty,
    onCheckout: () => alert('Wigiwama: this is a UI kit — checkout is not wired up.')
  }));
}
window.App = App;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/BestsellersGrid.jsx
try { (() => {
// BestsellersGrid — four-up product grid with section header.
// Mirrors the brand book's "Our Bestsellers" email layout (page 47).
const PRODUCTS = [{
  id: 'p1',
  name: 'Cream White Beanbag Chair',
  price: 184,
  reviews: 152,
  photo: '../../assets/photos/beanbag-chair-cream-kid.jpg',
  swatches: ['#F0E9D9', '#B98B3B', '#3F4A36', '#C58F70'],
  quote: '"Perfect! The best purchase for our kids room, very comfortable even for adults." — Megija T.'
}, {
  id: 'p2',
  name: 'Bear Beanbag Cream',
  price: 142,
  reviews: 21,
  photo: '../../assets/photos/bear-beanbag-cream.jpg',
  swatches: ['#F0E9D9', '#B98B3B', '#C58F70'],
  quote: '"Excellent quality, good service and fast delivery. Love it!!!" — Zane S.'
}, {
  id: 'p3',
  name: 'Toffee Moon Chair',
  price: 254,
  reviews: 34,
  photo: '../../assets/photos/moon-chair-toffee-kid.jpg',
  swatches: ['#C58F70', '#B98B3B', '#3F4A36'],
  quote: '"It\'s very qualitative and super kid friendly but designed to be a part of the house." — Amanda T.'
}, {
  id: 'p4',
  name: 'Cloud Armchair Blue',
  price: 169,
  reviews: 47,
  photo: '../../assets/photos/product-armchair-blue-column.jpg',
  swatches: ['#A9C0CC', '#F0E9D9', '#C58F70'],
  quote: '"The perfect little reading chair. My toddler carries it around the house herself." — Eline V.'
}];
window.PRODUCTS = PRODUCTS;
const bestsellersStyles = {
  wrap: {
    padding: '64px var(--wgw-gutter) 96px',
    maxWidth: 'var(--wgw-content-max)',
    margin: '0 auto'
  },
  head: {
    textAlign: 'center',
    marginBottom: 48
  },
  eyebrow: {
    fontSize: 12,
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: 'var(--wgw-ink-muted)'
  },
  title: {
    fontSize: 'clamp(40px, 4.8vw, 64px)',
    lineHeight: 1.05,
    marginTop: 12,
    color: 'var(--wgw-dark-gray)',
    letterSpacing: '-0.8px'
  },
  body: {
    fontSize: 16,
    lineHeight: 1.5,
    color: 'var(--wgw-ink-muted)',
    maxWidth: 540,
    margin: '14px auto 0',
    textWrap: 'pretty'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 24
  }
};
function BestsellersGrid({
  onOpenProduct
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: bestsellersStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: bestsellersStyles.head
  }, /*#__PURE__*/React.createElement("div", {
    style: bestsellersStyles.eyebrow
  }, "Explore Your Favourite Items"), /*#__PURE__*/React.createElement("h2", {
    style: bestsellersStyles.title
  }, "Our Bestsellers"), /*#__PURE__*/React.createElement("p", {
    style: bestsellersStyles.body
  }, "From cozy seating to versatile lounging essentials, explore the top picks that have captured hearts of many homes this summer.")), /*#__PURE__*/React.createElement("div", {
    style: bestsellersStyles.grid
  }, PRODUCTS.map(p => /*#__PURE__*/React.createElement(ProductCard, {
    key: p.id,
    product: p,
    onOpen: onOpenProduct
  }))));
}
window.BestsellersGrid = BestsellersGrid;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/BestsellersGrid.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CartDrawer.jsx
try { (() => {
// CartDrawer — right-edge slide-out cart.
const cartStyles = {
  scrim: {
    position: 'fixed',
    inset: 0,
    zIndex: 100,
    background: 'rgba(43,43,43,0.32)',
    transition: 'opacity 320ms cubic-bezier(.22,.61,.36,1)'
  },
  panel: {
    position: 'fixed',
    top: 0,
    right: 0,
    height: '100%',
    width: 'min(440px, 92vw)',
    background: 'var(--wgw-paper)',
    zIndex: 101,
    boxShadow: '0 40px 80px -20px rgba(43,43,43,0.18)',
    display: 'flex',
    flexDirection: 'column',
    transition: 'transform 360ms cubic-bezier(.22,.61,.36,1)'
  },
  head: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '24px 28px',
    borderBottom: '1px solid var(--wgw-border)'
  },
  title: {
    fontSize: 20,
    color: 'var(--wgw-dark-gray)'
  },
  body: {
    flex: 1,
    overflowY: 'auto',
    padding: '12px 28px'
  },
  line: {
    display: 'grid',
    gridTemplateColumns: '88px 1fr auto',
    gap: 16,
    padding: '20px 0',
    borderBottom: '1px solid var(--wgw-border)'
  },
  thumb: {
    width: 88,
    height: 88,
    borderRadius: 8,
    overflow: 'hidden',
    background: 'var(--wgw-white)'
  },
  thumbImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6
  },
  name: {
    fontSize: 14,
    color: 'var(--wgw-dark-gray)'
  },
  color: {
    fontSize: 12,
    color: 'var(--wgw-ink-muted)'
  },
  qty: {
    display: 'inline-flex',
    alignItems: 'center',
    border: '1px solid var(--wgw-border-strong)',
    borderRadius: 6,
    marginTop: 4,
    width: 'fit-content'
  },
  qtyBtn: {
    background: 'transparent',
    border: 0,
    width: 28,
    height: 28,
    cursor: 'pointer',
    color: 'var(--wgw-dark-gray)',
    fontFamily: 'inherit',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  qtyVal: {
    padding: '0 10px',
    fontSize: 13,
    fontVariantNumeric: 'tabular-nums'
  },
  price: {
    fontSize: 14,
    color: 'var(--wgw-dark-gray)',
    fontVariantNumeric: 'tabular-nums'
  },
  foot: {
    padding: '24px 28px',
    borderTop: '1px solid var(--wgw-border)',
    background: 'var(--wgw-paper)'
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: 16,
    fontSize: 15,
    color: 'var(--wgw-dark-gray)'
  },
  shipNote: {
    fontSize: 12,
    color: 'var(--wgw-ink-muted)',
    marginBottom: 16
  },
  checkout: {
    width: '100%',
    padding: '18px 24px',
    borderRadius: 8,
    background: 'var(--wgw-dark-gray)',
    color: 'var(--wgw-white)',
    border: 0,
    cursor: 'pointer',
    fontSize: 13,
    letterSpacing: '0.08em',
    fontFamily: 'inherit'
  },
  empty: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 48,
    textAlign: 'center',
    gap: 16
  }
};
function CartDrawer({
  open,
  lines,
  onClose,
  onChangeQty,
  onCheckout
}) {
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      ...cartStyles.scrim,
      opacity: open ? 1 : 0,
      pointerEvents: open ? 'auto' : 'none'
    },
    onClick: onClose
  }), /*#__PURE__*/React.createElement("aside", {
    style: {
      ...cartStyles.panel,
      transform: open ? 'translateX(0)' : 'translateX(100%)'
    },
    "aria-hidden": !open
  }, /*#__PURE__*/React.createElement("div", {
    style: cartStyles.head
  }, /*#__PURE__*/React.createElement("div", {
    style: cartStyles.title
  }, "Your bag"), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Close cart",
    onClick: onClose,
    style: {
      background: 'none',
      border: 0,
      cursor: 'pointer',
      color: 'var(--wgw-dark-gray)',
      padding: 4
    }
  }, /*#__PURE__*/React.createElement(Icon.Close, null))), lines.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: cartStyles.empty
  }, /*#__PURE__*/React.createElement(Icon.Bag, {
    width: "32",
    height: "32"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      color: 'var(--wgw-dark-gray)'
    }
  }, "Your bag is empty"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: 'var(--wgw-ink-muted)',
      maxWidth: 260
    }
  }, "Add a beanbag, sofa or playset and it will appear here.")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: cartStyles.body
  }, lines.map(l => /*#__PURE__*/React.createElement("div", {
    key: l.id,
    style: cartStyles.line
  }, /*#__PURE__*/React.createElement("div", {
    style: cartStyles.thumb
  }, /*#__PURE__*/React.createElement("img", {
    src: l.photo,
    alt: "",
    style: cartStyles.thumbImg
  })), /*#__PURE__*/React.createElement("div", {
    style: cartStyles.info
  }, /*#__PURE__*/React.createElement("div", {
    style: cartStyles.name
  }, l.name), /*#__PURE__*/React.createElement("div", {
    style: cartStyles.color
  }, "Color: Matcha"), /*#__PURE__*/React.createElement("div", {
    style: cartStyles.qty
  }, /*#__PURE__*/React.createElement("button", {
    style: cartStyles.qtyBtn,
    onClick: () => onChangeQty(l.id, l.qty - 1)
  }, /*#__PURE__*/React.createElement(Icon.Minus, {
    width: "14",
    height: "14"
  })), /*#__PURE__*/React.createElement("span", {
    style: cartStyles.qtyVal
  }, l.qty), /*#__PURE__*/React.createElement("button", {
    style: cartStyles.qtyBtn,
    onClick: () => onChangeQty(l.id, l.qty + 1)
  }, /*#__PURE__*/React.createElement(Icon.Plus, {
    width: "14",
    height: "14"
  })))), /*#__PURE__*/React.createElement("div", {
    style: cartStyles.price
  }, "\u20AC", l.price * l.qty)))), /*#__PURE__*/React.createElement("div", {
    style: cartStyles.foot
  }, /*#__PURE__*/React.createElement("div", {
    style: cartStyles.totalRow
  }, /*#__PURE__*/React.createElement("span", null, "Subtotal"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontVariantNumeric: 'tabular-nums'
    }
  }, "\u20AC", total)), /*#__PURE__*/React.createElement("div", {
    style: cartStyles.shipNote
  }, "Free shipping over \u20AC250. Every purchase over \u20AC250 comes with a delightful gift."), /*#__PURE__*/React.createElement("button", {
    style: cartStyles.checkout,
    onClick: onCheckout
  }, "CHECKOUT \u2014 \u20AC", total)))));
}
window.CartDrawer = CartDrawer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CartDrawer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CategoryStrip.jsx
try { (() => {
// CategoryStrip — three-up image links to category pages.
// Built as the "rectangle" base layout: square photos with slightly
// rounded corners, label below.
const CATEGORIES = [{
  name: 'Beanbags',
  label: 'Pick your favourite',
  photo: '../../assets/photos/beanbag-category.jpg'
}, {
  name: 'Chairs',
  label: 'A seat of their own',
  photo: '../../assets/photos/product-armchair-blue-column.jpg'
}, {
  name: 'Moon Chairs',
  label: 'Curl up and read',
  photo: '../../assets/photos/moon-chair-category.jpg'
}, {
  name: 'Playsets',
  label: 'Build, stack, play',
  photo: '../../assets/photos/lifestyle-playset-temple-boy.jpg'
}];
const categoryStyles = {
  wrap: {
    padding: '96px var(--wgw-gutter) 32px',
    maxWidth: 'var(--wgw-content-max)',
    margin: '0 auto'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 18
  },
  card: {
    cursor: 'pointer',
    textDecoration: 'none',
    color: 'inherit'
  },
  photo: {
    width: '100%',
    aspectRatio: '1 / 1',
    borderRadius: 12,
    overflow: 'hidden',
    background: 'var(--wgw-white)',
    transition: 'opacity 260ms cubic-bezier(.22,.61,.36,1)'
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block'
  },
  meta: {
    marginTop: 14
  },
  eyebrow: {
    fontSize: 11,
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: 'var(--wgw-ink-muted)'
  },
  name: {
    fontSize: 22,
    marginTop: 4,
    lineHeight: 1.1,
    color: 'var(--wgw-dark-gray)'
  }
};
function CategoryStrip() {
  const [hover, setHover] = React.useState(null);
  return /*#__PURE__*/React.createElement("section", {
    style: categoryStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: categoryStyles.grid
  }, CATEGORIES.map((c, i) => /*#__PURE__*/React.createElement("a", {
    key: c.name,
    style: categoryStyles.card,
    onMouseEnter: () => setHover(i),
    onMouseLeave: () => setHover(null)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...categoryStyles.photo,
      opacity: hover != null && hover !== i ? 0.62 : 1
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: c.photo,
    alt: "",
    style: categoryStyles.img
  })), /*#__PURE__*/React.createElement("div", {
    style: categoryStyles.meta
  }, /*#__PURE__*/React.createElement("div", {
    style: categoryStyles.eyebrow
  }, c.label), /*#__PURE__*/React.createElement("div", {
    style: categoryStyles.name
  }, c.name))))));
}
window.CategoryStrip = CategoryStrip;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CategoryStrip.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
// Footer — newsletter, four columns, social row.
const footerStyles = {
  wrap: {
    background: 'var(--wgw-dark-gray)',
    color: 'var(--wgw-paper)'
  },
  inner: {
    maxWidth: 'var(--wgw-content-max)',
    margin: '0 auto',
    padding: '96px var(--wgw-gutter) 32px'
  },
  news: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 64,
    paddingBottom: 64,
    borderBottom: '1px solid rgba(242,240,234,0.18)'
  },
  newsHead: {
    fontSize: 'clamp(28px, 3vw, 44px)',
    lineHeight: 1.05,
    letterSpacing: '-0.4px',
    margin: 0,
    fontWeight: 400
  },
  newsForm: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    gap: 16,
    color: 'var(--wgw-paper)'
  },
  inputRow: {
    display: 'flex',
    alignItems: 'stretch',
    borderBottom: '1px solid var(--wgw-paper)',
    paddingBottom: 8
  },
  input: {
    background: 'transparent',
    border: 0,
    color: 'var(--wgw-paper)',
    flex: 1,
    fontFamily: 'inherit',
    fontSize: 16,
    outline: 'none',
    padding: '8px 0'
  },
  subBtn: {
    background: 'transparent',
    border: 0,
    color: 'var(--wgw-paper)',
    fontFamily: 'inherit',
    fontSize: 12,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6
  },
  newsNote: {
    fontSize: 12,
    color: 'rgba(242,240,234,0.6)',
    maxWidth: 360
  },
  cols: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 48,
    padding: '64px 0'
  },
  col: {
    display: 'flex',
    flexDirection: 'column',
    gap: 14
  },
  colHead: {
    fontSize: 12,
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: 'rgba(242,240,234,0.7)',
    marginBottom: 6
  },
  link: {
    fontSize: 14,
    color: 'var(--wgw-paper)',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'opacity 260ms'
  },
  base: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 32,
    borderTop: '1px solid rgba(242,240,234,0.18)',
    fontSize: 12,
    color: 'rgba(242,240,234,0.7)'
  },
  social: {
    display: 'flex',
    gap: 18,
    color: 'var(--wgw-paper)'
  }
};
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    style: footerStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: footerStyles.inner
  }, /*#__PURE__*/React.createElement("div", {
    style: footerStyles.news
  }, /*#__PURE__*/React.createElement("h3", {
    style: footerStyles.newsHead
  }, "Join the", /*#__PURE__*/React.createElement("br", null), "Wigiwama family", /*#__PURE__*/React.createElement("br", null), "for early access"), /*#__PURE__*/React.createElement("form", {
    style: footerStyles.newsForm,
    onSubmit: e => e.preventDefault()
  }, /*#__PURE__*/React.createElement("div", {
    style: footerStyles.inputRow
  }, /*#__PURE__*/React.createElement("input", {
    style: footerStyles.input,
    placeholder: "Your email"
  }), /*#__PURE__*/React.createElement("button", {
    style: footerStyles.subBtn
  }, "Subscribe ", /*#__PURE__*/React.createElement(Icon.ArrowRight, {
    width: "14",
    height: "14"
  }))), /*#__PURE__*/React.createElement("span", {
    style: footerStyles.newsNote
  }, "By subscribing you agree to our Privacy Policy. We send one email a month, at most."))), /*#__PURE__*/React.createElement("div", {
    style: footerStyles.cols
  }, /*#__PURE__*/React.createElement("div", {
    style: footerStyles.col
  }, /*#__PURE__*/React.createElement("span", {
    style: footerStyles.colHead
  }, "Shop"), ['Beanbags', 'Sofas', 'Chairs', 'Playsets', 'Decor', 'All Products'].map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    style: footerStyles.link
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: footerStyles.col
  }, /*#__PURE__*/React.createElement("span", {
    style: footerStyles.colHead
  }, "Discover"), ['Our Story', 'Our Materials', 'Made in Latvia', 'Sustainability', 'Press'].map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    style: footerStyles.link
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: footerStyles.col
  }, /*#__PURE__*/React.createElement("span", {
    style: footerStyles.colHead
  }, "Help"), ['Contact us', 'Shipping & returns', 'FAQ', 'Care guide', 'Trade & partnership'].map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    style: footerStyles.link
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: footerStyles.col
  }, /*#__PURE__*/React.createElement("span", {
    style: footerStyles.colHead
  }, "Visit"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      lineHeight: 1.5,
      color: 'var(--wgw-paper)'
    }
  }, "Wigiwama showroom", /*#__PURE__*/React.createElement("br", null), "Avotu iela 23,", /*#__PURE__*/React.createElement("br", null), "Riga, Latvia LV-1011"))), /*#__PURE__*/React.createElement("div", {
    style: footerStyles.base
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2024 Wigiwama, SIA. Handmade in Latvia."), /*#__PURE__*/React.createElement("div", {
    style: footerStyles.social
  }, /*#__PURE__*/React.createElement("a", null, /*#__PURE__*/React.createElement(Icon.Instagram, {
    width: "18",
    height: "18"
  })), /*#__PURE__*/React.createElement("a", null, /*#__PURE__*/React.createElement(Icon.Pinterest, {
    width: "18",
    height: "18"
  })), /*#__PURE__*/React.createElement("a", null, /*#__PURE__*/React.createElement(Icon.Facebook, {
    width: "18",
    height: "18"
  }))))));
}
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Header.jsx
try { (() => {
// Header — sticky top nav. Categories left, wordmark center, lang + search + bag right.
// Matches wigiwama.com mockup on p51 of the brand book.
const NAV_LINKS = ['Beanbags', 'Chairs', 'Moon Chairs', 'Playsets', 'Decor', 'All Products'];
const headerStyles = {
  wrap: {
    position: 'sticky',
    top: 0,
    zIndex: 50,
    background: 'var(--wgw-paper)',
    borderBottom: '1px solid transparent'
  },
  bar: {
    display: 'grid',
    gridTemplateColumns: '1fr auto 1fr',
    alignItems: 'center',
    gap: 'var(--wgw-space-5)',
    padding: '22px var(--wgw-gutter)',
    maxWidth: 'var(--wgw-content-max)',
    margin: '0 auto'
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '28px',
    fontSize: 14,
    color: 'var(--wgw-dark-gray)'
  },
  link: {
    cursor: 'pointer',
    position: 'relative',
    padding: '4px 0',
    whiteSpace: 'nowrap'
  },
  brand: {
    display: 'inline-flex',
    alignItems: 'center',
    cursor: 'pointer',
    color: 'var(--wgw-dark-gray)'
  },
  brandImg: {
    height: 30,
    display: 'block'
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: 18,
    justifyContent: 'flex-end',
    color: 'var(--wgw-dark-gray)'
  },
  iconBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'none',
    border: 0,
    padding: 6,
    cursor: 'pointer',
    color: 'inherit',
    transition: 'opacity 260ms cubic-bezier(.22,.61,.36,1)'
  },
  lang: {
    fontSize: 13,
    letterSpacing: '0.04em'
  },
  cartCount: {
    background: 'var(--wgw-dark-gray)',
    color: 'var(--wgw-paper)',
    fontSize: 10,
    lineHeight: 1,
    padding: '3px 6px',
    borderRadius: 999,
    marginLeft: -10,
    marginTop: -14,
    fontVariantNumeric: 'tabular-nums',
    minWidth: 8,
    textAlign: 'center'
  }
};
function Header({
  activeCategory = 'Beanbags',
  cartCount = 0,
  onLogo,
  onCart
}) {
  const [hovered, setHovered] = React.useState(null);
  return /*#__PURE__*/React.createElement("header", {
    style: headerStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: headerStyles.bar
  }, /*#__PURE__*/React.createElement("nav", {
    style: headerStyles.links
  }, NAV_LINKS.map(n => {
    const active = n === activeCategory;
    const isHovered = hovered === n;
    return /*#__PURE__*/React.createElement("span", {
      key: n,
      style: {
        ...headerStyles.link,
        opacity: hovered && hovered !== n ? 0.5 : 1,
        borderBottom: active ? '1px solid var(--wgw-dark-gray)' : '1px solid transparent'
      },
      onMouseEnter: () => setHovered(n),
      onMouseLeave: () => setHovered(null)
    }, n);
  })), /*#__PURE__*/React.createElement("a", {
    style: headerStyles.brand,
    onClick: onLogo,
    "aria-label": "Wigiwama home"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo/wordmark-black.png",
    alt: "wigiwama",
    style: headerStyles.brandImg
  })), /*#__PURE__*/React.createElement("div", {
    style: headerStyles.right
  }, /*#__PURE__*/React.createElement("span", {
    style: headerStyles.lang
  }, "EN"), /*#__PURE__*/React.createElement("button", {
    style: headerStyles.iconBtn,
    "aria-label": "Search"
  }, /*#__PURE__*/React.createElement(Icon.Search, null)), /*#__PURE__*/React.createElement("button", {
    style: headerStyles.iconBtn,
    "aria-label": "Bag",
    onClick: onCart
  }, /*#__PURE__*/React.createElement(Icon.Bag, null), cartCount > 0 && /*#__PURE__*/React.createElement("span", {
    style: headerStyles.cartCount
  }, cartCount)))));
}
window.Header = Header;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
// Hero — full-bleed photo with the canonical brand line overlaid.
// Mirrors the brand book's "full screen" base layout (page 37).
const heroStyles = {
  wrap: {
    position: 'relative',
    width: '100%',
    aspectRatio: '16 / 9',
    minHeight: 460,
    maxHeight: '92vh',
    overflow: 'hidden',
    background: 'var(--wgw-dark-gray)'
  },
  img: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center 35%'
  },
  // Subtle bottom gradient for legibility — never on top.
  shade: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.32) 100%)'
  },
  hd: {
    position: 'absolute',
    top: 28,
    left: 'var(--wgw-gutter)',
    color: 'var(--wgw-white)',
    fontSize: 13,
    letterSpacing: '-0.2px'
  },
  headline: {
    position: 'absolute',
    left: 'var(--wgw-gutter)',
    bottom: 'clamp(48px, 9vw, 120px)',
    color: 'var(--wgw-white)',
    fontSize: 'clamp(40px, 6.4vw, 92px)',
    lineHeight: 1.05,
    fontWeight: 400,
    letterSpacing: '-1.2px',
    maxWidth: '14ch',
    margin: 0
  },
  cta: {
    position: 'absolute',
    right: 'var(--wgw-gutter)',
    bottom: 'clamp(48px, 9vw, 120px)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
    color: 'var(--wgw-white)',
    fontSize: 12,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    cursor: 'pointer',
    padding: '14px 0',
    transition: 'opacity 260ms cubic-bezier(.22,.61,.36,1)'
  }
};
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: heroStyles.wrap
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/settee-category.jpg",
    alt: "",
    style: heroStyles.img
  }), /*#__PURE__*/React.createElement("div", {
    style: heroStyles.shade
  }), /*#__PURE__*/React.createElement("div", {
    style: heroStyles.hd
  }, "wigiwama\xA0\xA03h"), /*#__PURE__*/React.createElement("h1", {
    style: heroStyles.headline
  }, "Made for Kids", /*#__PURE__*/React.createElement("br", null), "Designed for Homes"), /*#__PURE__*/React.createElement("a", {
    style: heroStyles.cta
  }, "Shop Collection ", /*#__PURE__*/React.createElement(Icon.ArrowRight, {
    width: "14",
    height: "14"
  })));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Icons.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Lucide-style stroke icons. 1.5px, rounded line-cap/join, currentColor.
// We inline rather than depending on Lucide CDN so this works fully offline.
const iconBase = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
};
const Icon = {
  Search: p => /*#__PURE__*/React.createElement("svg", _extends({}, iconBase, p), /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m20 20-3.5-3.5"
  })),
  Bag: p => /*#__PURE__*/React.createElement("svg", _extends({}, iconBase, p), /*#__PURE__*/React.createElement("path", {
    d: "M5 7h14l-1.2 12a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 7Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 7V5a3 3 0 0 1 6 0v2"
  })),
  Menu: p => /*#__PURE__*/React.createElement("svg", _extends({}, iconBase, p), /*#__PURE__*/React.createElement("line", {
    x1: "4",
    y1: "7",
    x2: "20",
    y2: "7"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "4",
    y1: "12",
    x2: "20",
    y2: "12"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "4",
    y1: "17",
    x2: "20",
    y2: "17"
  })),
  Close: p => /*#__PURE__*/React.createElement("svg", _extends({}, iconBase, p), /*#__PURE__*/React.createElement("line", {
    x1: "5",
    y1: "5",
    x2: "19",
    y2: "19"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "19",
    y1: "5",
    x2: "5",
    y2: "19"
  })),
  ChevronRight: p => /*#__PURE__*/React.createElement("svg", _extends({}, iconBase, p), /*#__PURE__*/React.createElement("path", {
    d: "M9 6l6 6-6 6"
  })),
  ChevronDown: p => /*#__PURE__*/React.createElement("svg", _extends({}, iconBase, p), /*#__PURE__*/React.createElement("path", {
    d: "M6 9l6 6 6-6"
  })),
  ArrowRight: p => /*#__PURE__*/React.createElement("svg", _extends({}, iconBase, p), /*#__PURE__*/React.createElement("line", {
    x1: "5",
    y1: "12",
    x2: "19",
    y2: "12"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m13 6 6 6-6 6"
  })),
  Heart: p => /*#__PURE__*/React.createElement("svg", _extends({}, iconBase, p), /*#__PURE__*/React.createElement("path", {
    d: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
  })),
  Plus: p => /*#__PURE__*/React.createElement("svg", _extends({}, iconBase, p), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "5",
    x2: "12",
    y2: "19"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "5",
    y1: "12",
    x2: "19",
    y2: "12"
  })),
  Minus: p => /*#__PURE__*/React.createElement("svg", _extends({}, iconBase, p), /*#__PURE__*/React.createElement("line", {
    x1: "5",
    y1: "12",
    x2: "19",
    y2: "12"
  })),
  Star: ({
    filled = true,
    ...p
  }) => /*#__PURE__*/React.createElement("svg", _extends({}, iconBase, {
    fill: filled ? 'currentColor' : 'none'
  }, p), /*#__PURE__*/React.createElement("path", {
    d: "m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77 5.82 21l1.18-6.88-5-4.87 6.91-1.01L12 2z"
  })),
  Instagram: p => /*#__PURE__*/React.createElement("svg", _extends({}, iconBase, p), /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "3",
    width: "18",
    height: "18",
    rx: "5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17.5",
    cy: "6.5",
    r: "0.6",
    fill: "currentColor"
  })),
  Pinterest: p => /*#__PURE__*/React.createElement("svg", _extends({}, iconBase, p), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M11.4 7c2.5-.4 4.6.9 4.8 3.2.3 2.4-1.3 4.5-3.6 4.6-1.5 0-2-.8-1.8-1.8.3-1.3.9-2.8 1-3.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m11 14-1.6 6"
  })),
  Facebook: p => /*#__PURE__*/React.createElement("svg", _extends({}, iconBase, p), /*#__PURE__*/React.createElement("path", {
    d: "M14 4h-2a3 3 0 0 0-3 3v3H7v4h2v6h4v-6h2.5l.5-4H13V8a1 1 0 0 1 1-1h2V4z"
  }))
};
window.Icon = Icon;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Icons.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ProductCard.jsx
try { (() => {
// ProductCard — single storefront tile. Photo on white card, name & price
// below, five-star rating with review count.
const productCardStyles = {
  wrap: {
    cursor: 'pointer',
    textDecoration: 'none',
    color: 'inherit',
    display: 'block'
  },
  photo: {
    width: '100%',
    aspectRatio: '1 / 1',
    background: 'var(--wgw-white)',
    borderRadius: 12,
    overflow: 'hidden',
    transition: 'opacity 260ms cubic-bezier(.22,.61,.36,1)',
    position: 'relative'
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block'
  },
  heartBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 36,
    height: 36,
    borderRadius: 999,
    background: 'rgba(255,255,255,0.85)',
    border: 0,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--wgw-dark-gray)',
    opacity: 0,
    transition: 'opacity 260ms'
  },
  meta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    marginTop: 14
  },
  name: {
    fontSize: 15,
    lineHeight: 1.25,
    color: 'var(--wgw-dark-gray)'
  },
  price: {
    fontSize: 15,
    color: 'var(--wgw-dark-gray)',
    fontVariantNumeric: 'tabular-nums',
    whiteSpace: 'nowrap'
  },
  stars: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
    color: 'var(--wgw-amber)'
  },
  count: {
    color: 'var(--wgw-ink-faint)',
    fontSize: 12,
    marginLeft: 4
  }
};
function ProductCard({
  product,
  onOpen
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", {
    style: productCardStyles.wrap,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick: () => onOpen && onOpen(product)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...productCardStyles.photo,
      opacity: hover ? 0.78 : 1
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: product.photo,
    alt: product.name,
    style: productCardStyles.img
  }), /*#__PURE__*/React.createElement("button", {
    style: {
      ...productCardStyles.heartBtn,
      opacity: hover ? 1 : 0
    },
    "aria-label": "Save to wishlist",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement(Icon.Heart, {
    width: "16",
    height: "16"
  }))), /*#__PURE__*/React.createElement("div", {
    style: productCardStyles.meta
  }, /*#__PURE__*/React.createElement("div", {
    style: productCardStyles.name
  }, product.name.split(' ').slice(0, -1).join(' '), /*#__PURE__*/React.createElement("br", null), product.name.split(' ').slice(-1)), /*#__PURE__*/React.createElement("div", {
    style: productCardStyles.price
  }, "\u20AC", product.price)), /*#__PURE__*/React.createElement("div", {
    style: productCardStyles.stars
  }, /*#__PURE__*/React.createElement(Icon.Star, {
    width: "13",
    height: "13"
  }), /*#__PURE__*/React.createElement(Icon.Star, {
    width: "13",
    height: "13"
  }), /*#__PURE__*/React.createElement(Icon.Star, {
    width: "13",
    height: "13"
  }), /*#__PURE__*/React.createElement(Icon.Star, {
    width: "13",
    height: "13"
  }), /*#__PURE__*/React.createElement(Icon.Star, {
    width: "13",
    height: "13"
  }), /*#__PURE__*/React.createElement("span", {
    style: productCardStyles.count
  }, product.reviews)));
}
window.ProductCard = ProductCard;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ProductCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ProductDetail.jsx
try { (() => {
// ProductDetail — full product page. Mirrors the iPad mockup on page 50.
// Photo gallery left (1 hero + 4 supporting), spec panel right.
const productDetailStyles = {
  wrap: {
    padding: '32px var(--wgw-gutter) 96px',
    maxWidth: 'var(--wgw-content-max)',
    margin: '0 auto'
  },
  back: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 12,
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: 'var(--wgw-ink-muted)',
    cursor: 'pointer',
    marginBottom: 28
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1.5fr 1fr',
    gap: 64,
    alignItems: 'flex-start'
  },
  gallery: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 14
  },
  galleryHero: {
    gridColumn: '1 / -1',
    aspectRatio: '4 / 3',
    background: 'var(--wgw-white)',
    borderRadius: 12,
    overflow: 'hidden'
  },
  galleryThumb: {
    aspectRatio: '1 / 1',
    background: 'var(--wgw-white)',
    borderRadius: 12,
    overflow: 'hidden'
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block'
  },
  panel: {
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
    position: 'sticky',
    top: 100
  },
  price: {
    fontSize: 22,
    color: 'var(--wgw-dark-gray)',
    fontVariantNumeric: 'tabular-nums'
  },
  name: {
    fontSize: 32,
    lineHeight: 1.05,
    letterSpacing: '-0.4px',
    color: 'var(--wgw-dark-gray)'
  },
  swRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12
  },
  swLabel: {
    fontSize: 12,
    color: 'var(--wgw-ink-muted)'
  },
  swatches: {
    display: 'flex',
    gap: 10
  },
  swatch: {
    width: 36,
    height: 36,
    borderRadius: 8,
    cursor: 'pointer',
    position: 'relative',
    boxShadow: 'inset 0 0 0 1px rgba(43,43,43,0.08)'
  },
  swatchActive: {
    boxShadow: 'inset 0 0 0 1px rgba(43,43,43,0.08), 0 0 0 1px var(--wgw-dark-gray), 0 0 0 4px var(--wgw-paper)'
  },
  reviews: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    color: 'var(--wgw-amber)'
  },
  quote: {
    fontSize: 14,
    lineHeight: 1.5,
    color: 'var(--wgw-ink-muted)',
    fontStyle: 'normal'
  },
  addBtn: {
    background: 'transparent',
    color: 'var(--wgw-dark-gray)',
    border: '1px solid var(--wgw-dark-gray)',
    borderRadius: 8,
    padding: '18px 24px',
    fontSize: 13,
    letterSpacing: '0.08em',
    cursor: 'pointer',
    textAlign: 'center',
    fontFamily: 'inherit',
    transition: 'background 260ms, color 260ms'
  },
  addBtnHover: {
    background: 'var(--wgw-dark-gray)',
    color: 'var(--wgw-white)'
  },
  delivery: {
    fontSize: 13,
    color: 'var(--wgw-ink-muted)'
  },
  accord: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '18px 0',
    borderTop: '1px solid var(--wgw-border)',
    cursor: 'pointer',
    fontSize: 14,
    color: 'var(--wgw-dark-gray)'
  }
};
function ProductDetail({
  product,
  onBack,
  onAddToCart
}) {
  const [activeColor, setActiveColor] = React.useState(0);
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("main", {
    style: productDetailStyles.wrap
  }, /*#__PURE__*/React.createElement("a", {
    style: productDetailStyles.back,
    onClick: onBack
  }, "\u2190 Back to shop"), /*#__PURE__*/React.createElement("div", {
    style: productDetailStyles.grid
  }, /*#__PURE__*/React.createElement("div", {
    style: productDetailStyles.gallery
  }, /*#__PURE__*/React.createElement("div", {
    style: productDetailStyles.galleryHero
  }, /*#__PURE__*/React.createElement("img", {
    src: product.photo,
    alt: product.name,
    style: productDetailStyles.img
  })), /*#__PURE__*/React.createElement("div", {
    style: productDetailStyles.galleryThumb
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/beanbag-category.jpg",
    alt: "",
    style: productDetailStyles.img
  })), /*#__PURE__*/React.createElement("div", {
    style: productDetailStyles.galleryThumb
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/moon-chair-category.jpg",
    alt: "",
    style: productDetailStyles.img
  })), /*#__PURE__*/React.createElement("div", {
    style: productDetailStyles.galleryThumb
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/detail-corduroy-cream-trim.png",
    alt: "",
    style: productDetailStyles.img
  })), /*#__PURE__*/React.createElement("div", {
    style: productDetailStyles.galleryThumb
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/factory-cutting.jpg",
    alt: "",
    style: productDetailStyles.img
  }))), /*#__PURE__*/React.createElement("aside", {
    style: productDetailStyles.panel
  }, /*#__PURE__*/React.createElement("div", {
    style: productDetailStyles.price
  }, "\u20AC", product.price), /*#__PURE__*/React.createElement("h1", {
    style: productDetailStyles.name
  }, product.name), /*#__PURE__*/React.createElement("div", {
    style: productDetailStyles.swRow
  }, /*#__PURE__*/React.createElement("div", {
    style: productDetailStyles.swLabel
  }, "Color: ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--wgw-dark-gray)'
    }
  }, "Matcha")), /*#__PURE__*/React.createElement("div", {
    style: productDetailStyles.swatches
  }, product.swatches.map((c, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      ...productDetailStyles.swatch,
      ...(i === activeColor ? productDetailStyles.swatchActive : null),
      background: c
    },
    onClick: () => setActiveColor(i)
  })))), /*#__PURE__*/React.createElement("div", {
    style: productDetailStyles.reviews
  }, /*#__PURE__*/React.createElement(Icon.Star, {
    width: "14",
    height: "14"
  }), /*#__PURE__*/React.createElement(Icon.Star, {
    width: "14",
    height: "14"
  }), /*#__PURE__*/React.createElement(Icon.Star, {
    width: "14",
    height: "14"
  }), /*#__PURE__*/React.createElement(Icon.Star, {
    width: "14",
    height: "14"
  }), /*#__PURE__*/React.createElement(Icon.Star, {
    width: "14",
    height: "14"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--wgw-ink-muted)',
      fontSize: 13,
      marginLeft: 4
    }
  }, product.reviews, " reviews")), /*#__PURE__*/React.createElement("p", {
    style: productDetailStyles.quote
  }, product.quote), /*#__PURE__*/React.createElement("button", {
    style: {
      ...productDetailStyles.addBtn,
      ...(hover ? productDetailStyles.addBtnHover : null)
    },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick: () => onAddToCart && onAddToCart(product)
  }, "ADD TO CART \u2014 \u20AC", product.price), /*#__PURE__*/React.createElement("div", {
    style: productDetailStyles.delivery
  }, "Arrives before Friday, 27 of September"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: productDetailStyles.accord
  }, "Highlights ", /*#__PURE__*/React.createElement(Icon.ChevronRight, {
    width: "16",
    height: "16"
  })), /*#__PURE__*/React.createElement("div", {
    style: productDetailStyles.accord
  }, "Product details ", /*#__PURE__*/React.createElement(Icon.ChevronRight, {
    width: "16",
    height: "16"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      ...productDetailStyles.accord,
      borderBottom: '1px solid var(--wgw-border)'
    }
  }, "Care & materials ", /*#__PURE__*/React.createElement(Icon.ChevronRight, {
    width: "16",
    height: "16"
  }))))));
}
window.ProductDetail = ProductDetail;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ProductDetail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/SplitFeature.jsx
try { (() => {
// SplitFeature — paper / amber split layout.
// Page 39 — "split screen" base layout.
const splitStyles = {
  wrap: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    minHeight: 560,
    width: '100%'
  },
  photo: {
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  },
  panel: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 'clamp(40px, 6vw, 100px)'
  },
  eyebrow: {
    fontSize: 12,
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    marginBottom: 24
  },
  headline: {
    fontSize: 'clamp(36px, 4.4vw, 64px)',
    lineHeight: 1.05,
    letterSpacing: '-0.8px',
    margin: 0,
    fontWeight: 400
  },
  body: {
    fontSize: 16,
    lineHeight: 1.5,
    marginTop: 28,
    maxWidth: 440
  },
  cta: {
    marginTop: 36,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
    fontSize: 12,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    cursor: 'pointer',
    alignSelf: 'flex-start',
    paddingBottom: 6,
    borderBottom: '1px solid currentColor',
    transition: 'opacity 260ms cubic-bezier(.22,.61,.36,1)'
  }
};

// Variant 1 — paper panel left, photo right.
function SplitFeature({
  eyebrow = 'Summer Reading Club',
  headline = 'A Cosy Reading\nCorner For the\nLittle Ones',
  body = 'Create a welcoming spot for children to curl up with their favourite books and inspire a lifelong love of reading. Join the Wigiwama Summer Reading Club to inspire your kids to read.',
  cta = 'Read the story',
  photo = '../../assets/photos/moon-chair-category.jpg',
  panelColor = 'paper',
  reverse = false
}) {
  const palette = {
    paper: {
      bg: 'var(--wgw-paper)',
      text: 'var(--wgw-dark-gray)'
    },
    amber: {
      bg: 'var(--wgw-amber)',
      text: 'var(--wgw-white)'
    },
    dark: {
      bg: 'var(--wgw-dark-gray)',
      text: 'var(--wgw-paper)'
    },
    white: {
      bg: 'var(--wgw-white)',
      text: 'var(--wgw-dark-gray)'
    }
  }[panelColor];
  const panel = /*#__PURE__*/React.createElement("div", {
    style: {
      ...splitStyles.panel,
      background: palette.bg,
      color: palette.text
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: splitStyles.eyebrow
  }, eyebrow), /*#__PURE__*/React.createElement("h2", {
    style: splitStyles.headline
  }, headline.split('\n').map((l, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      display: 'block'
    }
  }, l))), /*#__PURE__*/React.createElement("p", {
    style: splitStyles.body
  }, body), /*#__PURE__*/React.createElement("a", {
    style: splitStyles.cta
  }, cta, /*#__PURE__*/React.createElement(Icon.ArrowRight, {
    width: "14",
    height: "14"
  })));
  const image = /*#__PURE__*/React.createElement("div", {
    style: {
      ...splitStyles.photo,
      backgroundImage: `url('${photo}')`
    }
  });
  return /*#__PURE__*/React.createElement("section", {
    style: splitStyles.wrap
  }, reverse ? image : panel, reverse ? panel : image);
}
window.SplitFeature = SplitFeature;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/SplitFeature.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/StoryRectangle.jsx
try { (() => {
// StoryRectangle — the rectangle base layout (pages 41–42).
// A rounded rectangle on a paper background, containing either:
//   - a photo                (variant="photo")
//   - a colored block w/ text (variant="text")
const rectStyles = {
  wrap: {
    padding: '32px var(--wgw-gutter) 96px',
    maxWidth: 'var(--wgw-content-max)',
    margin: '0 auto'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: 24
  },
  rect: {
    aspectRatio: '4 / 3',
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    display: 'flex',
    background: 'var(--wgw-white)'
  },
  textInside: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    padding: 'clamp(28px, 4vw, 56px)',
    width: '100%',
    height: '100%'
  },
  eyebrow: {
    fontSize: 11,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    marginBottom: 14
  },
  headline: {
    fontSize: 'clamp(28px, 3.4vw, 48px)',
    lineHeight: 1.05,
    letterSpacing: '-0.4px',
    margin: 0,
    fontWeight: 400
  },
  body: {
    fontSize: 15,
    lineHeight: 1.4,
    marginTop: 14,
    maxWidth: 360,
    opacity: 0.9
  },
  cta: {
    marginTop: 22,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 11,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    cursor: 'pointer',
    alignSelf: 'flex-start',
    paddingBottom: 4,
    borderBottom: '1px solid currentColor'
  },
  photoOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.32) 100%)'
  },
  photoHeadline: {
    position: 'absolute',
    left: 'clamp(20px, 3vw, 40px)',
    bottom: 'clamp(20px, 3vw, 40px)',
    color: 'var(--wgw-white)',
    fontSize: 'clamp(24px, 2.6vw, 36px)',
    lineHeight: 1.05,
    fontWeight: 400,
    margin: 0,
    letterSpacing: '-0.4px',
    maxWidth: '14ch'
  }
};
function StoryRectangle() {
  return /*#__PURE__*/React.createElement("section", {
    style: rectStyles.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: rectStyles.grid
  }, /*#__PURE__*/React.createElement("div", {
    style: rectStyles.rect
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/factory-cutting.jpg",
    alt: "",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: rectStyles.photoOverlay
  }), /*#__PURE__*/React.createElement("h3", {
    style: rectStyles.photoHeadline
  }, "Discover", /*#__PURE__*/React.createElement("br", null), "Our Materials")), /*#__PURE__*/React.createElement("div", {
    style: {
      ...rectStyles.rect,
      background: 'var(--wgw-amber)',
      color: 'var(--wgw-white)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: rectStyles.textInside
  }, /*#__PURE__*/React.createElement("div", {
    style: rectStyles.eyebrow
  }, "Wigiwama"), /*#__PURE__*/React.createElement("h3", {
    style: rectStyles.headline
  }, "Handmade", /*#__PURE__*/React.createElement("br", null), "with Love", /*#__PURE__*/React.createElement("br", null), "and Care"), /*#__PURE__*/React.createElement("p", {
    style: rectStyles.body
  }, "With over a decade of experience, we are proud to supply the largest retailers in Europe with products handmade in our factory in Latvia."), /*#__PURE__*/React.createElement("a", {
    style: rectStyles.cta
  }, "Read the story ", /*#__PURE__*/React.createElement(Icon.ArrowRight, {
    width: "12",
    height: "12"
  }))))));
}
window.StoryRectangle = StoryRectangle;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/StoryRectangle.jsx", error: String((e && e.message) || e) }); }

})();
