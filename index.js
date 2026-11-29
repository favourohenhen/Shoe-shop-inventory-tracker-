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
    colour: "Grey",
    price: 70000,
    quantity: 0
  },
  {
    name: "Retro Runner",
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 3
  },
  {
    name: "Retro Runner",
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 1
  },
  {
    name: "Retro Runner",
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 0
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 3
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
  },
  {
    name: "Retro Runner",
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 1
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
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 5
  },
  {
    name: "Retro Runner",
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 0
  },
  {
    name: "Retro Runner",
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
    quantity: 0
  },
  {
    name: "Retro Runner",
    sku: "RTR-GRY-42",
    category: "Sneakers",
    size: 42,
    colour: "Grey",
    price: 70000,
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
    totalAssetValue =  totalAssetValue + productValue
  }
  totalAsset.textContent = "₦" + totalAssetValue.toLocaleString()/* END CODE TO CALCULATE THE TOTAL ASSET*/




  let inStockCount = 0;
  let lowStockCount = 0;
  let outStockCount = 0;
  let rows = "";
/* CODE TO CALCULATE THE PAGINATION 0F EACH PAGE FROM START TO END, TO SHOW THE STATUS OF EACH PRODUCT, CALCULATE THE STATUS PREVIEW BAR, TO THE DATA OF PRODUCT TO THE TABLE*/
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
      outStockCount++
    } else if (statusQuantity > 3) {
      let inStock = "In stock"
      status = inStock
      statusClass = "status-in-stock"
      inStockCount++
    } else {
      let lowStock = "Low stock"
      status = lowStock
      statusClass = "status-low-stock"
      lowStockCount++
    }
    inStock.textContent = inStockCount
    outStock.textContent = outStockCount
    lowStock.textContent = lowStockCount

    inStockBar.style.width = (inStockCount / inventory.length) * 100 + "%"
    outStockBar.style.width = (outStockCount / inventory.length) * 100 + "%"
    lowStockBar.style.width = (lowStockCount / inventory.length) * 100 + "%"

    productCount.textContent = inventory.length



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
displayInventory()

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
  inventory.push(newProduct)
  displayInventory()
  closeProductDialog()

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
}