
document.addEventListener('DOMContentLoaded', () => {

  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const searchInput = document.getElementById('search-input');
  const noResultsMsg = document.getElementById('no-results');

  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxInfo = document.getElementById('lightbox-info');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const closeBtn = document.getElementById('close-btn');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  const themeToggleBtn = document.getElementById('theme-toggle');

  
  let activeCategory = 'all';  
  let searchTerm = '';          
  let visibleItems = [];        
  let currentIndex = 0;         
  function filterGallery() {
    visibleItems = [];

    galleryItems.forEach(item => {
      const itemCategory = item.getAttribute('data-category');
      const itemTitle = (item.getAttribute('data-title') || '').toLowerCase();
      const itemAuthor = (item.getAttribute('data-author') || '').toLowerCase();

      let matchesCategory = false;
      if (activeCategory === 'all') {
        matchesCategory = true;
      } else if (itemCategory === activeCategory) {
        matchesCategory = true;
      }

      let matchesSearch = false;
      if (searchTerm === '') {
        matchesSearch = true;
      } else if (itemTitle.includes(searchTerm) || itemAuthor.includes(searchTerm) || itemCategory.includes(searchTerm)) {
        matchesSearch = true;
      }

      if (matchesCategory && matchesSearch) {
        item.classList.remove('hide');
        visibleItems.push(item);
      } else {
        item.classList.add('hide');
      }
    });
    if (visibleItems.length === 0) {
      noResultsMsg.classList.add('show');
    } else {
      noResultsMsg.classList.remove('show');
    }
  }

  function updateLightboxContent() {
    if (visibleItems.length === 0) return;

    const currentItem = visibleItems[currentIndex];
    
    const imgElement = currentItem.querySelector('.gallery-img');
    const title = currentItem.getAttribute('data-title') || 'Untitled Photo';
    const category = currentItem.getAttribute('data-category') || 'General';
    const author = currentItem.getAttribute('data-author') || 'Unknown Photographer';

    lightboxImg.src = imgElement.src;
    lightboxImg.alt = imgElement.alt || title;
    lightboxTitle.textContent = title;
    
    const formattedCategory = category.charAt(0).toUpperCase() + category.slice(1);
    lightboxInfo.innerHTML = `<span>Category: ${formattedCategory}</span> • <span>Photo by ${author}</span>`;
    
    lightboxCounter.textContent = `${currentIndex + 1} of ${visibleItems.length}`;
  }

  function openLightbox(itemElement) {
    const foundIndex = visibleItems.indexOf(itemElement);

    if (foundIndex !== -1) {
      currentIndex = foundIndex;
    } else {
      currentIndex = 0;
    }

    updateLightboxContent();

    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');

    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');

    document.body.style.overflow = '';
  }

  function showNextImage() {
    if (visibleItems.length === 0) return;

    currentIndex = currentIndex + 1;

    if (currentIndex >= visibleItems.length) {
      currentIndex = 0;
    }

    updateLightboxContent();
  }

  function showPrevImage() {
    if (visibleItems.length === 0) return;

    currentIndex = currentIndex - 1;

    if (currentIndex < 0) {
      currentIndex = visibleItems.length - 1;
    }

    updateLightboxContent();
  }
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      openLightbox(item);
    });
  });

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));

      button.classList.add('active');

      activeCategory = button.getAttribute('data-filter');

      filterGallery();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      searchTerm = event.target.value.trim().toLowerCase();
      filterGallery();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showNextImage();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showPrevImage();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeLightbox();
    });
  }

  if (lightboxBackdrop) {
    lightboxBackdrop.addEventListener('click', closeLightbox);
  }

  document.addEventListener('keydown', (event) => {
    if (lightbox.classList.contains('active')) {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowRight') {
        showNextImage();
      } else if (event.key === 'ArrowLeft') {
        showPrevImage();
      }
    }
  });

  function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      document.documentElement.setAttribute('data-theme', 'dark');
      if (themeToggleBtn) themeToggleBtn.textContent = '☀️';
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      if (themeToggleBtn) themeToggleBtn.textContent = '🌙';
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      let newTheme = 'light';

      if (currentTheme === 'light') {
        newTheme = 'dark';
        themeToggleBtn.textContent = '☀️';
      } else {
        newTheme = 'light';
        themeToggleBtn.textContent = '🌙';
      }

      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  initTheme();
  filterGallery();

});
