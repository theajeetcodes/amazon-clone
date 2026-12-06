const body = document.body

const app = document.createElement("div");
app.classList.add("app");
body.appendChild(app);

createNavbar(app);
createSnav(app);
renderProducts(app, productList);




