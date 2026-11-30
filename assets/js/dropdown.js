document.addEventListener('DOMContentLoaded', function() {
    function bindFilterGroup(buttonSelector, listSelector, attrName, filteredValue, filteredClass) {
        var buttons = document.querySelectorAll(buttonSelector);
        var list = document.querySelector(listSelector);
        if (!buttons.length || !list) {
            return;
        }
        buttons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var mode = btn.getAttribute(attrName);
                list.classList.toggle(filteredClass, mode === filteredValue);
                buttons.forEach(function(other) {
                    var isActive = other === btn;
                    other.classList.toggle('is-active', isActive);
                    other.setAttribute('aria-pressed', isActive ? 'true' : 'false');
                });
            });
        });
    }

    bindFilterGroup('[data-highlights-filter]', '.highlights-list', 'data-highlights-filter', 'recent', 'highlights-list--recent');
    bindFilterGroup('[data-pub-filter]', '.paper-list', 'data-pub-filter', 'selected', 'paper-list--selected');
});
