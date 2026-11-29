// Example starter JavaScript for preventing form submissions when there are invalid fields
(() => {
  'use strict'

  const forms = document.querySelectorAll('form[data-bs-validate]')

  for (const form of forms) {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }
      form.classList.add('was-validated');
      for (const control of form.elements) {
        if (control.willValidate) {
          control.setAttribute('aria-invalid', String(!control.validity.valid))
        }
      }
    })

    // Clear aria-invalid as users correct individual fields
    form.addEventListener('input', event => {
      const control = event.target
      if (control.willValidate && control.hasAttribute('aria-invalid')) {
        control.setAttribute('aria-invalid', String(!control.validity.valid))
      }
    })
  }
})()
const searchBox = document.getElementById("searchBox");

if (searchBox) {
    const searchInput = searchBox.querySelector("input");
    const searchBtn = searchBox.querySelector("button");

    searchBtn.addEventListener("click", function (e) {
        if (!searchBox.classList.contains("open")) {
            e.preventDefault();
            searchBox.classList.add("open");
            searchInput.focus();
        } else if (searchInput.value.trim() === "") {
            e.preventDefault();
            searchBox.classList.remove("open");
        }
    });

    document.addEventListener("click", function (e) {
        if (!searchBox.contains(e.target) && searchInput.value.trim() === "") {
            searchBox.classList.remove("open");
        }
    });
}
