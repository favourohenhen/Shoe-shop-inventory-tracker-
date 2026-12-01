const inventoryList = document.getElementById("inventory-list")
const inventory = [
  {
    name: "Classic Low-Top",
    sku: "CLS-WHT-40",
    category: "Sneakers",
    size: 40,
    colour: "White",
    price: 60000,
    quantity: 8
  },
  {
    name: "Classic Low-Top",
    sku: "CLS-WHT-41",
    category: "Sneakers",
    size: 41,
    colour: "White",
    price: 60000,
    quantity: 2
  },
  {
    name: "Classic Low-Top",
    sku: "CLS-BLK-40",
    category: "Sneakers",
    size: 40,
    colour: "Black",
    price: 60000,
    quantity: 0
  },
  {
    name: "Classic Low-Top",
    sku: "CLS-BLK-41",
    category: "Sneakers",
    size: 41,
    colour: "Black",
    price: 60000,
    quantity: 6
  },
  {
    name: "Retro Runner",
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
  },
  {
    name: "Retro Runner",
    sku: "RTR-BLK-43",
    category: "Sneakers",
    size: 43,
    colour: "Black",
    price: 70000,
    quantity: 3
  },
  {
    name: "Retro Runner",
    sku: "RTR-WHT-42",
    category: "Sneakers",
    size: 42,
    colour: "White",
    price: 70000,
    quantity: 9
  },
  {
    name: "Retro Runner",
    sku: "RTR-NAV-43",
    category: "Sneakers",
    size: 43,
    colour: "Navy",
    price: 70000,
    quantity: 1
  },
  {
    name: "Leather Slide",
    sku: "SND-BRN-38",
    category: "Sandals",
    size: 38,
    colour: "Brown",
    price: 28000,
    quantity: 12
  },
  {
    name: "Leather Slide",
    sku: "SND-BLK-39",
    category: "Sandals",
    size: 39,
    colour: "Black",
    price: 28000,
    quantity: 1
  },
  {
    name: "Leather Slide",
    sku: "SND-TAN-40",
    category: "Sandals",
    size: 40,
    colour: "Tan",
    price: 28000,
    quantity: 4
  },
  {
    name: "Leather Slide",
    sku: "SND-BLK-40",
    category: "Sandals",
    size: 40,
    colour: "Black",
    price: 28000,
    quantity: 0
  },
  {
    name: "Block Heel",
    sku: "BLH-BLK-39",
    category: "Heels",
    size: 39,
    colour: "Black",
    price: 48000,
    quantity: 4
  },
  {
    name: "Block Heel",
    sku: "BLH-NUD-40",
    category: "Heels",
    size: 40,
    colour: "Nude",
    price: 48000,
    quantity: 0
  },
  {
    name: "Block Heel",
    sku: "BLH-RED-39",
    category: "Heels",
    size: 39,
    colour: "Red",
    price: 48000,
    quantity: 2
  },
  {
    name: "Block Heel",
    sku: "BLH-NUD-38",
    category: "Heels",
    size: 38,
    colour: "Nude",
    price: 48000,
    quantity: 7
  },
  {
    name: "Penny Loafer",
    sku: "PEN-BRN-42",
    category: "Loafers",
    size: 42,
    colour: "Brown",
    price: 58000,
    quantity: 6
  },
  {
    name: "Penny Loafer",
    sku: "PEN-BLK-43",
    category: "Loafers",
    size: 43,
    colour: "Black",
    price: 58000,
    quantity: 3
  },
  {
    name: "Penny Loafer",
    sku: "PEN-BRN-41",
    category: "Loafers",
    size: 41,
    colour: "Brown",
    price: 58000,
    quantity: 10
  },
  {
    name: "Penny Loafer",
    sku: "PEN-TAN-42",
    category: "Loafers",
    size: 42,
    colour: "Tan",
    price: 58000,
    quantity: 2
  },
  {
    name: "Ankle Boot",
    sku: "ANK-BLK-40",
    category: "Boots",
    size: 40,
    colour: "Black",
    price: 75000,
    quantity: 2
  },
  {
    name: "Ankle Boot",
    sku: "ANK-BRN-41",
    category: "Boots",
    size: 41,
    colour: "Brown",
    price: 75000,
    quantity: 7
  },
  {
    name: "Ankle Boot",
    sku: "ANK-BLK-42",
    category: "Boots",
    size: 42,
    colour: "Black",
    price: 75000,
    quantity: 0
  },
  {
    name: "Ankle Boot",
    sku: "ANK-TAN-39",
    category: "Boots",
    size: 39,
    colour: "Tan",
    price: 75000,
    quantity: 5
  },
  {
    name: "Canvas High-Top",
    sku: "CHT-WHT-40",
    category: "Sneakers",
    size: 40,
    colour: "White",
    price: 40000,
    quantity: 11
  },
  {
    name: "Canvas High-Top",
    sku: "CHT-BLK-41",
    category: "Sneakers",
    size: 41,
    colour: "Black",
    price: 40000,
    quantity: 3
  },
  {
    name: "Canvas High-Top",
    sku: "CHT-RED-42",
    category: "Sneakers",
    size: 42,
    colour: "Red",
    price: 40000,
    quantity: 1
  },
  {
    name: "Canvas High-Top",
    sku: "CHT-WHT-43",
    category: "Sneakers",
    size: 43,
    colour: "White",
    price: 40000,
    quantity: 0
  },
  {
    name: "Ballet Flat",
    sku: "BLF-BLK-37",
    category: "Flats",
    size: 37,
    colour: "Black",
    price: 32000,
    quantity: 8
  },
  {
    name: "Ballet Flat",
    sku: "BLF-NUD-38",
    category: "Flats",
    size: 38,
    colour: "Nude",
    price: 32000,
    quantity: 2
  },
  {
    name: "Ballet Flat",
    sku: "BLF-RED-39",
    category: "Flats",
    size: 39,
    colour: "Red",
    price: 32000,
    quantity: 6
  },
  {
    name: "Ballet Flat",
    sku: "BLF-BLK-40",
    category: "Flats",
    size: 40,
    colour: "Black",
    price: 32000,
    quantity: 0
  },
  {
    name: "Running Sneaker",
    sku: "RNS-GRY-41",
    category: "Sneakers",
    size: 41,
    colour: "Grey",
    price: 65000,
    quantity: 9
  },
  {
    name: "Running Sneaker",
    sku: "RNS-BLU-42",
    category: "Sneakers",
    size: 42,
    colour: "Blue",
    price: 65000,
    quantity: 3
  },
  {
    name: "Running Sneaker",
    sku: "RNS-BLK-43",
    category: "Sneakers",
    size: 43,
    colour: "Black",
    price: 65000,
    quantity: 5
  },
  {
    name: "Running Sneaker",
    sku: "RNS-WHT-40",
    category: "Sneakers",
    size: 40,
    colour: "White",
    price: 65000,
    quantity: 1
  },
  {
    name: "Strappy Sandal",
    sku: "STR-GLD-38",
    category: "Sandals",
    size: 38,
    colour: "Gold",
    price: 38000,
    quantity: 4
  },
  {
    name: "Strappy Sandal",
    sku: "STR-BLK-39",
    category: "Sandals",
    size: 39,
    colour: "Black",
    price: 38000,
    quantity: 0
  },
  {
    name: "Strappy Sandal",
    sku: "STR-NUD-40",
    category: "Sandals",
    size: 40,
    colour: "Nude",
    price: 38000,
    quantity: 7
  },
  {
    name: "Strappy Sandal",
    sku: "STR-GLD-39",
    category: "Sandals",
    size: 39,
    colour: "Gold",
    price: 38000,
    quantity: 2
  },
  {
    name: "Oxford Shoe",
    sku: "OXF-BRN-41",
    category: "Formal",
    size: 41,
    colour: "Brown",
    price: 68000,
    quantity: 6
  },
  {
    name: "Oxford Shoe",
    sku: "OXF-BLK-42",
    category: "Formal",
    size: 42,
    colour: "Black",
    price: 68000,
    quantity: 2
  },
  {
    name: "Oxford Shoe",
    sku: "OXF-BRN-43",
    category: "Formal",
    size: 43,
    colour: "Brown",
    price: 68000,
    quantity: 0
  },
  {
    name: "Oxford Shoe",
    sku: "OXF-BLK-40",
    category: "Formal",
    size: 40,
    colour: "Black",
    price: 68000,
    quantity: 9
  },
  {
    name: "Platform Sandal",
    sku: "PLS-WHT-38",
    category: "Sandals",
    size: 38,
    colour: "White",
    price: 45000,
    quantity: 5
  },
  {
    name: "Platform Sandal",
    sku: "PLS-BLK-39",
    category: "Sandals",
    size: 39,
    colour: "Black",
    price: 45000,
    quantity: 1
  },
  {
    name: "Platform Sandal",
    sku: "PLS-PNK-40",
    category: "Sandals",
    size: 40,
    colour: "Pink",
    price: 45000,
    quantity: 3
  },
  {
    name: "Platform Sandal",
    sku: "PLS-WHT-39",
    category: "Sandals",
    size: 39,
    colour: "White",
    price: 45000,
    quantity: 0
  },
  {
    name: "Court Sneaker",
    sku: "CRS-WHT-40",
    category: "Sneakers",
    size: 40,
    colour: "White",
    price: 55000,
    quantity: 10
  },
  {
    name: "Court Sneaker",
    sku: "CRS-BLK-41",
    category: "Sneakers",
    size: 41,
    colour: "Black",
    price: 55000,
    quantity: 4
  },
  {
    name: "Court Sneaker",
    sku: "CRS-GRN-42",
    category: "Sneakers",
    size: 42,
    colour: "Green",
    price: 55000,
    quantity: 2
  },
  {
    name: "Court Sneaker",
    sku: "CRS-WHT-43",
    category: "Sneakers",
    size: 43,
    colour: "White",
    price: 55000,
    quantity: 0
  },
  {
    name: "Casual Mule",
    sku: "CML-BRN-38",
    category: "Flats",
    size: 38,
    colour: "Brown",
    price: 36000,
    quantity: 8
  },
  {
    name: "Casual Mule",
    sku: "CML-BLK-39",
    category: "Flats",
    size: 39,
    colour: "Black",
    price: 36000,
    quantity: 3
  },
  {
    name: "Casual Mule",
    sku: "CML-CRM-40",
    category: "Flats",
    size: 40,
    colour: "Cream",
    price: 36000,
    quantity: 6
  },
  {
    name: "Casual Mule",
    sku: "CML-BRN-40",
    category: "Flats",
    size: 40,
    colour: "Brown",
    price: 36000,
    quantity: 0
  },
  {
    name: "Chelsea Boot",
    sku: "CHB-BLK-40",
    category: "Boots",
    size: 40,
    colour: "Black",
    price: 82000,
    quantity: 5
  },
  {
    name: "Chelsea Boot",
    sku: "CHB-BRN-41",
    category: "Boots",
    size: 41,
    colour: "Brown",
    price: 82000,
    quantity: 1
  },
  {
    name: "Chelsea Boot",
    sku: "CHB-BLK-42",
    category: "Boots",
    size: 42,
    colour: "Black",
    price: 82000,
    quantity: 7
  },
  {
    name: "Chelsea Boot",
    sku: "CHB-TAN-43",
    category: "Boots",
    size: 43,
    colour: "Tan",
    price: 82000,
    quantity: 0
  }
]

const inStock = document.getElementById("in-stock-count")
const outStock = document.getElementById("out-stock-count")
const lowStock = document.getElementById("low-stock-count")
const productCount = document.getElementById("product-count")
const inStockBar = document.querySelector(".in-stock")
const outStockBar = document.querySelector(".out-of-stock")
const lowStockBar = document.querySelector(".low-stock")
const nextPage = document.getElementById("next-page")
const previousPage = document.getElementById("previous-page")
const pageCountIndicator = document.getElementById("page-count")
const pageIndicator = document.getElementById("page-indicator")
const createProduct = document.getElementById("create-product")
const totalAsset = document.getElementById("asset-total")

let productPerPage = 20
let currentPage = 1
function displayInventory() {
  /* CODE TO CALCULATE THE TOTAL ASSET */
  let totalAssetValue = 0;
  for (let i = 0; i < inventory.length; i++) {
    let productValue = inventory[i].price * inventory[i].quantity
    totalAssetValue = totalAssetValue + productValue
  }
  totalAsset.textContent = "₦" + totalAssetValue.toLocaleString()/* END CODE TO CALCULATE THE TOTAL ASSET*/



/*Code for the summary calculation of products available */
  let inStockCount = 0;
  let lowStockCount = 0;
  let outStockCount = 0;

  for (let i = 0; i < inventory.length; i++) {
    let quantity = inventory[i].quantity;

    if (quantity === 0) {
      outStockCount++;
    } else if (quantity > 3) {
      inStockCount++;
    } else {
      lowStockCount++;
    }
  }
  inStock.textContent = inStockCount
  outStock.textContent = outStockCount
  lowStock.textContent = lowStockCount

  inStockBar.style.width = (inStockCount / inventory.length) * 100 + "%"
  outStockBar.style.width = (outStockCount / inventory.length) * 100 + "%"
  lowStockBar.style.width = (lowStockCount / inventory.length) * 100 + "%"

  productCount.textContent = inventory.length




  /* CODE TO CALCULATE THE PAGINATION 0F EACH PAGE FROM START TO END, TO SHOW THE STATUS OF EACH PRODUCT, CALCULATE THE STATUS PREVIEW BAR, TO THE DATA OF PRODUCT TO THE TABLE*/
  let rows = "";
  
  let startIndex = (currentPage - 1) * productPerPage
  let endIndex = startIndex + productPerPage

  for (let i = startIndex; i < endIndex && i < inventory.length; i++) {

    let statusQuantity = inventory[i].quantity
    let status = ""
    let statusClass = "";
    if (statusQuantity === 0) {
      let outStock = "Out of stock"
      status = outStock
      statusClass = "status-out-of-stock" /* Css style for the status */

    } else if (statusQuantity > 3) {
      let inStock = "In stock"
      status = inStock
      statusClass = "status-in-stock"

    } else {
      let lowStock = "Low stock"
      status = lowStock
      statusClass = "status-low-stock"

    }

    /* CODE TO SHOW 1THE DATA OF PRODUCT IN THE ARRAY ON THE HTML TABLE*/
    rows = rows + `
    <tr>
    <td>${i + 1}</td> 
     <td>
        <input
          type="checkbox"
          value="${inventory[i].sku}"
          aria-label="Select ${inventory[i].name}"
        >
      </td>
      
      <td>${inventory[i].name}</td>
      <td>${inventory[i].sku}</td>
      <td>${inventory[i].category}</td>
      <td>${inventory[i].size}</td>
      <td>${inventory[i].colour}</td>
      <td>₦${inventory[i].price}</td>
      <td>${inventory[i].quantity}</td>
      <td><span class="${statusClass}">${status}</span></td>
    <td>
  <select aria-label="Actions for ${inventory[i].name}">
    <option value="">Action</option>
    <option value="update">Update</option>
    <option value="delete">Delete</option>
  </select>
</td>
    
    
    </tr>
  `;
    /* END CODE TO CALCULATE THE PAGINATION 0F EACH PAGE FROM START TO END, TO SHOW THE STATUS OF EACH PRODUCT, CALCULATE THE STATUS PREVIEW BAR, TO THE DATA OF PRODUCT TO THE TABLE*/
  }

  inventoryList.innerHTML = rows;
  const totalPages = Math.ceil(inventory.length / productPerPage)
  pageIndicator.textContent = currentPage
  pageCountIndicator.textContent = totalPages
  /* END OF DISPLAY INVENTORY FUNCTION */
}

nextPage.onclick = function () {
  if (currentPage * productPerPage < inventory.length) {
    currentPage++
    displayInventory()
  }
}

previousPage.onclick = function () {
  if (currentPage > 1) {
    currentPage--
    displayInventory()
  } else {
    previousPage.disabled = currentPage = 0
  }
}
displayInventory()  /*calling the function displayinventory() */

/*Code to open & close the add product modal */
function openProductDialog() {
  createProduct.showModal()
}
function closeProductDialog() {
  createProduct.close()
}

/* CODE TO SAVE & ADD PRODUCT TO THE ARRAY LIST */
function saveProduct() {
  /*Code to connect the input id in html to js*/
  const nameInput = document.getElementById("product-name")
  const skuInput = document.getElementById("product-sku")
  const categoryInput = document.getElementById("product-category")
  const sizeInput = document.getElementById("product-size")
  const colorInput = document.getElementById("product-color")
  const priceInput = document.getElementById("product-price")
  const quantityInput = document.getElementById("product-quantity")

  /*Code to create a new object of products that wil be added to the array list by the user */
  const newProduct = {
    name: nameInput.value,
    sku: skuInput.value,
    category: categoryInput.value,
    size: Number(sizeInput.value),
    colour: colorInput.value,
    price: Number(priceInput.value),
    quantity: Number(quantityInput.value)
  }

  /*Code to make the user fill every field */
  if (
    nameInput.value === "" ||
    skuInput.value === "" ||
    categoryInput.value === "" ||
    sizeInput.value === "" ||
    colorInput.value === "" ||
    priceInput.value === "" ||
    quantityInput.value === ""
  ) {
    alert("Please fill in every field.")
    return
  }
  inventory.push(newProduct)
  displayInventory()
  closeProductDialog()

}

/*Code to open & close the mobile menu */
const mobileMenu = document.getElementById("mobile-menu")
const menuButton = document.querySelector(".hamburger")
function toggleMenu() {
  if (mobileMenu.style.display === "flex") {
    mobileMenu.style.display = "none"
    menuButton.setAttribute("aria-expanded", "false")
  } else {
    mobileMenu.style.display = "flex"
    menuButton.setAttribute("aria-expanded", "true")
  }
}

/*Code for the search bar *incoming */
const inventorySearch = document.getElementById("inventory-search")