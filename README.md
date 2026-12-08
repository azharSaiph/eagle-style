# Styleora – static site (HTML, CSS, Bootstrap 5)

## Files
- `index.html` – Home page (hero, categories, sale banner, featured products, newsletter)
- `shop.html` – Shop page (filters, product grid, sorting, pagination)
- `product-details.html` – Product page (gallery, size and colour, Add to Cart / Buy Now, tabs)
- `assets/css/style.css` – Brand colours and component styles on top of Bootstrap
- `assets/images/` – Product and banner photos (see list below)

## Running it
No server or database needed. Open `index.html` in a browser, or serve the folder with any static server, for example `python3 -m http.server 8000`.

Bootstrap 5, Font Awesome and Google Fonts load from CDNs, so you need an internet connection.

## Images to add to `assets/images/`
Download from the Unsplash/Pexels sources in your brief and check each licence before commercial use.

| File | Used for |
|---|---|
| hero-model.jpg | Home hero |
| sale-model.jpg | Home sale banner |
| women-dress-thumb.jpg, men-shirt-thumb.jpg, kids-dress-thumb.jpg, handbag-thumb.jpg | Home category tiles |
| shop-banner.jpg | Shop and product page banner |
| floral-dress.jpg, floral-dress-2.jpg, floral-dress-3.jpg | Product gallery |
| solid-shirt-men.jpg, girls-frock.jpg, casual-tshirt.jpg, womens-top.jpg, kids-tshirt.jpg, stylish-kurti.jpg, denim-jacket.jpg, summer-dress.jpg | Shop grid and featured products |

## Notes
- Prices are in ₹ and are static text. Update them in the HTML.
- Filters, sorting, cart and checkout are visual only. They need JavaScript or a backend to work. Say if you want a small JavaScript layer added for the cart.
- Design colours: Dark Brown `#3B1F16`, Chocolate `#6B3E2E`, Cream `#F5E8DC`, Background `#FFF9F4`, Beige `#D9B99B`.
