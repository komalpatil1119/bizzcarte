// header menu code

document.addEventListener("DOMContentLoaded", function () {
    const megaDropdown = document.querySelector(".mega-dropdown");
    const megaToggle = document.querySelector(".mega-toggle");
    const megaTitles = document.querySelectorAll(".mega-title");

    if (!megaDropdown || !megaToggle) return; // safety

    megaToggle.addEventListener("click", function (e) {
        e.preventDefault();
        megaDropdown.classList.toggle("open");
    });

    megaTitles.forEach(function (btn) {
        btn.addEventListener("click", function (e) {
            e.preventDefault();

            if (window.innerWidth < 992) {
                const currentList = btn.parentElement.querySelector(".mega-list");

                document.querySelectorAll(".mega-list").forEach(function (list) {
                    if (list !== currentList) {
                        list.classList.remove("show");
                    }
                });

                document.querySelectorAll(".mega-title").forEach(function (title) {
                    if (title !== btn) {
                        title.classList.remove("active");
                    }
                });

                currentList.classList.toggle("show");
                btn.classList.toggle("active");
            }
        });
    });

    document.addEventListener("click", function (e) {
        if (!megaDropdown.contains(e.target)) {
            megaDropdown.classList.remove("open");
        }
    });
});