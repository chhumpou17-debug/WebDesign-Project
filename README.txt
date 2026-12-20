 THE WEEKEND COFFEE - STUDENT PROJECT
======================================

HOW TO RUN
==========
1. Extract the ZIP file.
2. Open the "The-Weekend-Coffee" folder in Visual Studio Code.
3. Open "index.html".
4. Recommended: Right-click (index.html) and choose **Open with Live Server**.
   - If Live Server is not installed, open (index.html) directly in your browser.

PAGES
=====
- index.html: Home
- about.html: About Us
- menu.html: Menu, product filtering, and shopping cart
- contact.html: Contact form

FOLDER STRUCTURE
===================
- css/style.css: All styles and responsive layouts
- js/script.js: Products, filters, shopping cart, form validation, and animations
- images/: Optional folder for your own downloaded images

IMPORTANT NOTES
===============
- Product images currently use online Unsplash image URLs. Internet is needed to display them.
- Product names and prices are sample data. You can change them in the products array in `js/script.js`.
- The shopping cart is included directly in `menu.html`.
- The cart uses a normal JavaScript array to store selected products while the page is open. Cart items will reset when the page is refreshed.
- The contact form only validates and displays a demo success message. It does not send an email.
- The checkout button is for demonstration only. There is no real payment system or backend.
- Replace sample phone, email, and location details in `contact.html` with your project details.

LEARNING TOPICS INCLUDED
========================

HTML
====
- Semantic elements: header, nav, main, section, article, footer
- Links, images, and buttons
- Forms, labels, input, and textarea

CSS
===
- Flexbox: navigation, buttons, headings, and footer
- Grid: product cards, story layout, cart layout, and contact layout
- Responsive media queries for laptop, tablet, and phone
- Hover effects, transitions, and keyframes
- CSS variables
- Focus and reduced-motion styles
JAVASCRIPT
==========
- Variables, arrays, and objects
- Functions and parameters
- If statements and loops through array methods
- DOM selection and innerHTML
- Events and event delegation
- Filtering and searching products
- Shopping cart using a JavaScript array
- Form validation
- IntersectionObserver animations

SUGGESTED FIRST CUSTOMIZATIONS
==============================
1. Change the sample products and prices.
2. Replace sample contact information.
3. Add your own logo and coffee shop images.
4. Test the website at laptop, tablet, and mobile widths.
5. Practice explaining "addToCart()", "renderProducts()" , "renderInlineCart()", and "setupContactForm()".