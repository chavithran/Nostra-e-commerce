const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const products = document.querySelectorAll(".product-card");

function filterProducts() {

    const searchValue = searchInput.value.toLowerCase();
    const filterValue = filterSelect.value;

    products.forEach((product) => {

        const productName = product.querySelector("h3").textContent.toLowerCase();
        const category = product.getAttribute("data-category");

        const matchesSearch = productName.includes(searchValue);
        const matchesFilter = filterValue === "all" || category === filterValue;

        if(matchesSearch && matchesFilter){
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });
}

searchInput.addEventListener("keyup", filterProducts);

filterSelect.addEventListener("change", filterProducts);