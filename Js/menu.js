document.addEventListener("DOMContentLoaded", () => {

    const mainCourse = [
        {
            name: "Classic Ribeye Steak",
            description: "Rich, marbled ribeye grilled over open flame with garlic butter.",
            price: "BDT 2,499",
            image: "../Image/Classic%20Ribeye%20Steak.jpg",
            tag: "CHEF'S PICK"
        },
        {
            name: "Filet Mignon",
            description: "Ultra-tender beef, naturally lean and beautifully seared.",
            price: "BDT 2,999",
            image: "../Image/Filet%20Mignon%20Steak.jpg"
        },
        {
            name: "T-Bone Steak",
            description: "The best of both worlds, tender filet and flavorful strip.",
            price: "BDT 2,799",
            image: "../Image/T-Bone%20Steak.jpg"
        },
        {
            name: "New York Strip",
            description: "Bold, beefy flavor with a perfectly charred crust.",
            price: "BDT 2,199",
            image: "../Image/New%20York%20Strip%20Steak.jpg"
        },
        {
            name: "BBQ Glazed Beef Steak",
            description: "Flame-grilled beef finished with a smoky barbecue glaze.",
            price: "BDT 2,299",
            image: "../Image/BBQ%20Glazed%20Beef%20Steak.jpg"
        },
        {
            name: "Creamy Chicken Steak",
            description: "Juicy chicken steak in a silky, herbed cream sauce.",
            price: "BDT 1,399",
            image: "../Image/Creamy%20Chicken%20Steak.jpg"
        },
        {
            name: "Lemon Butter Fish Steak",
            description: "Pan-seared fish fillet with bright lemon butter.",
            price: "BDT 1,799",
            image: "../Image/Lemon%20Butter%20Fish%20Steak.jpg"
        },
        {
            name: "Classic Flame Burger",
            description: "Angus beef, cheddar cheese, greens and house sauce.",
            price: "BDT 899",
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=85"
        }
    ];

    const appetizers = [
        {
            name: "French Fries",
            description: "Golden, crisp and lightly salted.",
            price: "BDT 299",
            image: "../Image/French%20Fries.jpg"
        },
        {
            name: "Potato Wedges",
            description: "Seasoned wedges baked until crisp outside, fluffy inside.",
            price: "BDT 349",
            image: "../Image/Potato%20Wedges.jpg"
        },
        {
            name: "Creamy Coleslaw",
            description: "Fresh crunchy cabbage in a light, creamy dressing.",
            price: "BDT 249",
            image: "../Image/Creamy%20Coleslaw.jpg"
        },
        {
            name: "Garlic Mashed Potato",
            description: "Velvety mashed potato with roasted garlic and butter.",
            price: "BDT 349",
            image: "../Image/Garlic%20Mashed%20Potato.jpg"
        }
    ];

    const chefsSpecials = [
        {
            name: "Moody Ribeye Feast",
            description: "Signature ribeye platter served with a Blue Lagoon mocktail.",
            price: "BDT 3,999",
            image: "../Image/Moody%20Ribeye%20Feast%20with%20Blue%20Mocktail.jpg",
            tag: "SIGNATURE"
        },
        {
            name: "BBQ Brisket Feast",
            description: "Slow-smoked brisket with sides and fresh lemonade.",
            price: "BDT 3,499",
            image: "../Image/BBQ%20Brisket%20Feast%20with%20Lemonade.jpg"
        },
        {
            name: "Herb-Crusted Fish Feast",
            description: "Herb-crusted fish fillet served with fresh lemonade.",
            price: "BDT 2,799",
            image: "../Image/Herb-Crusted%20Fish%20with%20Lemonade.jpg"
        },
        {
            name: "Royal Wagyu Steak",
            description: "Premium wagyu beef with roasted vegetables and signature sauce.",
            price: "BDT 4,999",
            image: "https://images.unsplash.com/photo-1558030006-450675393462?w=800&q=85",
            tag: "PREMIUM"
        }
    ];

    const desserts = [
        {
            name: "Chocolate Indulgence",
            description: "Rich chocolate cake with silky chocolate cream.",
            price: "BDT 599",
            image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=85"
        },
        {
            name: "Vanilla Dream",
            description: "Classic vanilla ice cream with caramel drizzle.",
            price: "BDT 399",
            image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=85"
        },
        {
            name: "Berry Cheesecake",
            description: "Creamy cheesecake topped with fresh seasonal berries.",
            price: "BDT 549",
            image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800&q=85"
        },
        {
            name: "Golden Caramel Delight",
            description: "Delicate dessert finished with warm caramel.",
            price: "BDT 499",
            image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=85"
        }
    ];

    const beverages = [
        {
            name: "Strawberry Mojito",
            description: "Fresh strawberry, mint and sparkling lime.",
            price: "BDT 349",
            image: "../Image/Strawberry%20Mojito.jpg"
        },
        {
            name: "Blue Lagoon Mocktail",
            description: "A cool, citrusy blue mocktail over crushed ice.",
            price: "BDT 349",
            image: "../Image/Blue%20Lagoon%20Mocktail.jpg"
        },
        {
            name: "Classic Lemonade",
            description: "Freshly squeezed lemons, lightly sweetened.",
            price: "BDT 249",
            image: "../Image/Classic%20Lemonade.jpg"
        },
        {
            name: "Coca-Cola",
            description: "Chilled and served with ice.",
            price: "BDT 99",
            image: "../Image/coke.jpg"
        }
    ];

    // Build the cards for one category
    function renderFoodCards(list, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = list.map(food => `
            <article class="food-card food-reveal">
                <img class="food-media" src="${food.image}" alt="${food.name}" loading="lazy" decoding="async">
                ${food.tag ? `<span class="food-tag">${food.tag}</span>` : ""}
                <div class="food-glass">
                    <div class="food-head">
                        <h3>${food.name}</h3>
                        <span class="food-price">${food.price}</span>
                    </div>
                    <p>${food.description}</p>
                </div>
            </article>`).join("");
    }

    renderFoodCards(mainCourse, "mainCourseGrid");
    renderFoodCards(appetizers, "appetizersGrid");
    renderFoodCards(chefsSpecials, "specialsGrid");
    renderFoodCards(desserts, "dessertsGrid");
    renderFoodCards(beverages, "beveragesGrid");

    // Highlight the category tab of the section being viewed
    const tabs = document.querySelectorAll(".category-link");

    tabs.forEach(tab => tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.toggle("active", t === tab));
    }));

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    tabs.forEach(t => t.classList.toggle("active", t.getAttribute("href") === "#" + entry.target.id));
                }
            });
        }, { rootMargin: "-30% 0px -60% 0px" });

        document.querySelectorAll(".food-section").forEach(s => sectionObserver.observe(s));

        // Fade cards in as they scroll into view
        const cardObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("food-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        document.querySelectorAll(".food-card").forEach(c => cardObserver.observe(c));
    } else {
        document.querySelectorAll(".food-card").forEach(c => c.classList.add("food-visible"));
    }
});
