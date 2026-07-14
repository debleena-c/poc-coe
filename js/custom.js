// Store original font sizes
const originalFontSizes = new Map();
let currentScale = 1;

// Mobile Accessibility Controls
const mobileMoreBtn = document.querySelector('.mobile-top-bar .more-btn');
if (mobileMoreBtn) {
    mobileMoreBtn.addEventListener('click', () => {
        const options = ['Increase Size (A+)', 'Default Size (A)', 'Decrease Size (A-)', 'Toggle Contrast'];
        const choice = prompt('Accessibility Options:\n1. Increase Size (A+)\n2. Default Size (A)\n3. Decrease Size (A-)\n4. Toggle Contrast\n\nEnter option number:');

        if (choice === '1') {
            currentScale = Math.min(1.3, currentScale + 0.1);
            applyFontScale();
        } else if (choice === '2') {
            currentScale = 1;
            applyFontScale();
        } else if (choice === '3') {
            currentScale = Math.max(0.85, currentScale - 0.1);
            applyFontScale();
        } else if (choice === '4') {
            document.body.classList.toggle('high-contrast');
        }
    });
}

// Desktop Font Size Controls
const fontSizeBtns = document.querySelectorAll('.font-size-btn');
fontSizeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const btnText = e.currentTarget.textContent;
        if (btnText.includes('-')) {
            currentScale = Math.max(0.85, currentScale - 0.1);
        } else if (btnText.includes('+')) {
            currentScale = Math.min(1.3, currentScale + 0.1);
        } else {
            currentScale = 1;
        }
        applyFontScale();
    });
});

// Apply font scale function
function applyFontScale() {
    // Apply font size scaling to all text elements
    document.querySelectorAll('.top-bar *, .main-header *, .mobile-top-bar *, .mobile-header *').forEach(el => {
        if (!originalFontSizes.has(el)) {
            const computedStyle = window.getComputedStyle(el);
            originalFontSizes.set(el, parseFloat(computedStyle.fontSize));
        }
        const originalSize = originalFontSizes.get(el);
        el.style.fontSize = (originalSize * currentScale) + 'px';
    });

    // Scale SVG logos
    document.querySelectorAll('.emblem, .wave-logo, .mobile-emblem, .mobile-wave-logo').forEach(svg => {
        svg.style.transform = `scale(${currentScale})`;
    });
}

// Desktop Dropdown Menus
const dropdownToggles = document.querySelectorAll('.nav-menu .dropdown-toggle');
dropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
        e.preventDefault();
        const parent = toggle.parentElement;
        const dropdownMenu = parent.querySelector('.dropdown-menu-custom');

        // Close other dropdowns
        document.querySelectorAll('.dropdown-menu-custom').forEach(menu => {
            if (menu !== dropdownMenu) {
                menu.classList.remove('show');
            }
        });
        document.querySelectorAll('.dropdown-toggle').forEach(t => {
            if (t !== toggle) {
                t.classList.remove('active');
            }
        });

        // Toggle current dropdown
        dropdownMenu.classList.toggle('show');
        toggle.classList.toggle('active');
    });
});

// Close dropdowns when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item')) {
        document.querySelectorAll('.dropdown-menu-custom').forEach(menu => {
            menu.classList.remove('show');
        });
        document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
            toggle.classList.remove('active');
        });
    }
});

// Mobile Dropdown Menus
const mobileDropdownToggles = document.querySelectorAll('.mobile-dropdown-toggle');
mobileDropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
        const submenu = toggle.nextElementSibling;
        submenu.classList.toggle('show');
        toggle.classList.toggle('active');
    });
});

// Mobile Menu Toggle
const hamburgerBtn = document.getElementById('hamburgerBtn');
const closeMenuBtn = document.getElementById('closeMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');

hamburgerBtn.addEventListener('click', () => {
    mobileMenu.classList.add('active');
    mobileMenuOverlay.style.display = 'block';
    document.body.style.overflow = 'hidden';
});

closeMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    mobileMenuOverlay.style.display = 'none';
    document.body.style.overflow = 'auto';
});

mobileMenuOverlay.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    mobileMenuOverlay.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Search Modal
const desktopSearchBtn = document.getElementById('desktopSearchBtn');
const mobileSearchBtn = document.getElementById('mobileSearchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const closeSearchBtn = document.getElementById('closeSearchBtn');
const searchInput = document.getElementById('searchInput');
const searchSubmitBtn = document.getElementById('searchSubmitBtn');
const suggestionTags = document.querySelectorAll('.suggestion-tag');

// Open search modal
function openSearch() {
    searchOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
        searchInput.focus();
    }, 100);
}

// Close search modal
function closeSearch() {
    searchOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
    searchInput.value = '';
}

desktopSearchBtn.addEventListener('click', openSearch);
mobileSearchBtn.addEventListener('click', openSearch);
closeSearchBtn.addEventListener('click', closeSearch);

// Close on overlay click
searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) {
        closeSearch();
    }
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
        closeSearch();
    }
});

// Search submit
searchSubmitBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        console.log('Searching for:', query);
        alert(`Searching for: ${query}`);
        closeSearch();
    }
});

// Enter key to search
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) {
            console.log('Searching for:', query);
            alert(`Searching for: ${query}`);
            closeSearch();
        }
    }
});

// Suggestion tags
suggestionTags.forEach(tag => {
    tag.addEventListener('click', () => {
        const query = tag.textContent;
        console.log('Searching for:', query);
        alert(`Searching for: ${query}`);
        closeSearch();
    });
});

// Contrast Toggle
const contrastBtns = document.querySelectorAll('.contrast-btn');
contrastBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
    });
});