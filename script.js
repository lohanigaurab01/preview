document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Product Category Filtering (products.html)
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productItems = document.querySelectorAll(".product-item");

  function applyFilter(selectedCategory) {
    filterButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-filter") === selectedCategory);
    });

    productItems.forEach((item) => {
      const itemCategory = item.getAttribute("data-category");
      if (selectedCategory === "all" || itemCategory === selectedCategory) {
        item.style.display = "flex";
      } else {
        item.style.display = "none";
      }
    });
  }

  if (filterButtons.length > 0 && productItems.length > 0) {
    // Support optional ?category=solar (or carton, bathroom, etc.) in URL
    const urlParams = new URLSearchParams(window.location.search);
    const initialCategory = urlParams.get("category");
    if (initialCategory) {
      applyFilter(initialCategory);
    }

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selectedCategory = button.getAttribute("data-filter");
        applyFilter(selectedCategory);
      });
    });
  }

  // 4. Auto-select Product in Contact Form from URL Query (?product=...)
  const productSelect = document.getElementById("productInterest");
  if (productSelect) {
    const params = new URLSearchParams(window.location.search);
    const requestedProduct = params.get("product");
    if (requestedProduct) {
      let matched = false;
      Array.from(productSelect.options).forEach((option) => {
        if (option.value.toLowerCase() === requestedProduct.toLowerCase()) {
          option.selected = true;
          matched = true;
        }
      });
      if (!matched) {
        const customOpt = new Option(requestedProduct, requestedProduct, true, true);
        productSelect.add(customOpt);
      }
    }
  }

  // 5. Contact Form Validation & Submission Feedback (contact.html)
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const fullName = document.getElementById("fullName").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const product = document.getElementById("productInterest").value;
      const message = document.getElementById("message").value.trim();

      if (!fullName || !phone || !product || !message) {
        formFeedback.textContent = "Please fill in all required fields (*) before submitting.";
        formFeedback.className = "form-feedback error";
        return;
      }

      formFeedback.textContent = `Thank you, ${fullName}! Your inquiry for "${product}" has been recorded. Renu (Owner) from Preview Industries India will contact you at ${phone} shortly.`;
      formFeedback.className = "form-feedback success";
      contactForm.reset();
    });
  }
});