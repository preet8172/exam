 let inventory = JSON.parse(localStorage.getItem("store_items")) || [];
    let currentEditId = null;

    const form = document.getElementById("productForm");
    const container = document.getElementById("productContainer");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const itemData = {
            id: currentEditId || Date.now(),
            name: document.getElementById("title").value,
            price: parseFloat(document.getElementById("price").value),
            cat: document.getElementById("category").value,
            img: document.getElementById("image").value || 'https://placeholder.com'
        };

        if (currentEditId) {
            inventory = inventory.map(item => item.id === currentEditId ? itemData : item);
            currentEditId = null;
            document.getElementById("submitBtn").textContent = "Save Product";
        } else {
            inventory.push(itemData);
        }

        localStorage.setItem("store_items", JSON.stringify(inventory));
        form.reset();
        renderItems();
    });

    function renderItems() {
        container.innerHTML = "";
        
        const searchTerm = document.getElementById("searchBar").value.toLowerCase();
        const catTerm = document.getElementById("catFilter").value.toLowerCase();
        const sortMode = document.getElementById("priceSort").value;

        let viewList = inventory.filter(i => 
            i.name.toLowerCase().includes(searchTerm) && 
            i.cat.toLowerCase().includes(catTerm)
        );

        if (sortMode === "asc") viewList.sort((a, b) => a.price - b.price);
        if (sortMode === "desc") viewList.sort((a, b) => b.price - a.price);

        viewList.forEach(item => {
            const card = document.createElement("div");
            card.className = "item-card";
            card.innerHTML = `
                <img src="${item.img}" alt="product">
                <div class="item-info">
                    <h3>${item.name}</h3>
                    <p>₹${item.price.toLocaleString()} | <span>${item.cat}</span></p>
                </div>
                <div class="actions">
                    <button class="edit-btn" onclick="triggerEdit(${item.id})">Edit</button>
                    <button class="del-btn" onclick="removeItem(${item.id})">Delete</button>
                </div>
            `;
            container.appendChild(card);
        });
    }

    window.removeItem = (id) => {
        inventory = inventory.filter(i => i.id !== id);
        localStorage.setItem("store_items", JSON.stringify(inventory));
        renderItems();
    };

    window.triggerEdit = (id) => {
        const item = inventory.find(i => i.id === id);
        document.getElementById("title").value = item.name;
        document.getElementById("price").value = item.price;
        document.getElementById("category").value = item.cat;
        document.getElementById("image").value = item.img;
        currentEditId = id;
        document.getElementById("submitBtn").textContent = "Update Product";
        window.scrollTo(0,0);
    };

    document.querySelectorAll('.toolbar input, #priceSort').forEach(el => {
        el.addEventListener('input', renderItems);
    });

    renderItems();