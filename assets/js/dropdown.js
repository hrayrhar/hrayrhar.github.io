document.addEventListener('DOMContentLoaded', function() {
    var dropdownButton = document.querySelector('.dropdown-button');
    var oldUpdatesList = document.querySelector('#old-updates-list');

    if (dropdownButton && oldUpdatesList) {
        dropdownButton.addEventListener('click', function(event) {
            event.preventDefault();
            oldUpdatesList.style.display = oldUpdatesList.style.display === 'none' ? 'block' : 'none';
            dropdownButton.classList.toggle('dropdown-button-active');
        });
    }

    var filterButtons = document.querySelectorAll('.pub-filter-btn');
    var paperList = document.querySelector('.paper-list');

    if (filterButtons.length && paperList) {
        filterButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var mode = btn.getAttribute('data-pub-filter');
                var showSelected = mode === 'selected';
                paperList.classList.toggle('paper-list--selected', showSelected);

                filterButtons.forEach(function(other) {
                    var isActive = other === btn;
                    other.classList.toggle('is-active', isActive);
                    other.setAttribute('aria-pressed', isActive ? 'true' : 'false');
                });
            });
        });
    }
});
