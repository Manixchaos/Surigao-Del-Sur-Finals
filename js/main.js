document.addEventListener('DOMContentLoaded', function() {
    initDestinations();
    initSearch();
    initFilter();
    initGallery();
    initInquiryForm();
});

function initDestinations() {
    const container = document.getElementById('destinations-container');
    if (!container) return;
    displayDestinations(destinations);
}

function displayDestinations(destArray) {
    const container = document.getElementById('destinations-container');
    if (!container) return;
    container.innerHTML = '';
    if (destArray.length === 0) {
        container.innerHTML = '<div class="col-12 text-center py-5"><h4 class="text-muted">No destinations found</h4><p>Try adjusting your filter criteria</p></div>';
        return;
    }
    destArray.forEach(dest => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4 mb-4';
        col.innerHTML = `
            <div class="destination-card h-100" style="cursor:pointer;" onclick="window.location.href='${dest.pageUrl}'">
                <div class="position-relative">
                    <img src="${dest.image}" alt="${dest.name}" style="height:200px; width:100%; object-fit:cover;">
                    <span class="category-badge position-absolute top-0 end-0 m-3">${dest.category}</span>
                </div>
                <div class="p-3">
                    <h5 style="color:#218af2; font-weight:700;">${dest.name}</h5>
                    <p class="text-muted small mb-2">📍 ${dest.municipality}</p>
                    <p class="text-muted small">${dest.shortDescription}</p>
                    <div class="d-flex gap-2 mt-3">
                        <button class="btn-yellow btn-sm" style="padding:8px 16px;" onclick="event.stopPropagation(); showDetails(${dest.id})">View Details</button>
                    </div>
                </div>
            </div>`;
        container.appendChild(col);
    });
}

function initFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const activeFilter = this.dataset.category;
            let filtered = activeFilter === 'All' ? destinations : destinations.filter(d => d.category === activeFilter);
            displayDestinations(filtered);
        });
    });
}

function showDetails(destId) {
    const dest = destinations.find(d => d.id === destId);
    if (!dest) return;
    const existingModal = document.getElementById('destinationModal');
    if (existingModal) existingModal.remove();
    const modalHTML = `
        <div class="modal fade" id="destinationModal" tabindex="-1">
            <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">${dest.name}</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <img src="${dest.image}" alt="${dest.name}" class="img-fluid rounded mb-3 w-100" style="max-height:300px; object-fit:cover;">
                        <span class="category-badge">${dest.category}</span>
                        <span class="ms-2 text-muted">📍 ${dest.municipality}</span>
                        <h6 class="mt-3" style="color:#218af2;">Full Description</h6><p>${dest.fullDescription}</p>
                        <h6 style="color:#218af2;">Location</h6><p>${dest.location}</p>
                        <h6 style="color:#218af2;">Activities</h6><ul>${dest.activities.map(a => `<li>${a}</li>`).join('')}</ul>
                        <h6 style="color:#218af2;">Best Time to Visit</h6><p>${dest.bestTimeToVisit}</p>
                        <h6 style="color:#218af2;">Entrance Fee</h6><p>${dest.entranceFee}</p>
                        <h6 style="color:#218af2;">Opening Hours</h6><p>${dest.openingHours}</p>
                        <div class="alert" style="background:#e8f4fd; border-left:4px solid #218af2;">
                            <h6 style="color:#218af2;">💡 Travel Tips</h6><p class="mb-0">${dest.travelTips}</p>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <a href="${dest.pageUrl}" class="btn-brand">View Full Page</a>
                        <a href="inquiry.html" class="btn-yellow">Inquire Now</a>
                        <button class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    </div>
                </div>
            </div>
        </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById('destinationModal'));
    modal.show();
    document.getElementById('destinationModal').addEventListener('hidden.bs.modal', function() { this.remove(); });
}

function initGallery() {
    const galleryImages = document.querySelectorAll('.gallery-img');
    if (!galleryImages.length) return;
    let currentIndex = 0;
    const imagesArray = Array.from(galleryImages);
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = '<button class="lightbox-close">&times;</button><button class="lightbox-prev">&lsaquo;</button><button class="lightbox-next">&rsaquo;</button><div><img src="" alt=""><div class="lightbox-caption"></div></div>';
    document.body.appendChild(lightbox);
    const lightboxImg = lightbox.querySelector('img');
    const caption = lightbox.querySelector('.lightbox-caption');
    galleryImages.forEach((img, i) => {
        img.addEventListener('click', () => { currentIndex = i; update(); lightbox.classList.add('active'); document.body.style.overflow = 'hidden'; });
    });
    function update() { lightboxImg.src = imagesArray[currentIndex].src; caption.textContent = imagesArray[currentIndex].alt || `Image ${currentIndex + 1} of ${imagesArray.length}`; }
    lightbox.querySelector('.lightbox-close').addEventListener('click', () => { lightbox.classList.remove('active'); document.body.style.overflow = ''; });
    lightbox.querySelector('.lightbox-next').addEventListener('click', () => { currentIndex = (currentIndex + 1) % imagesArray.length; update(); });
    lightbox.querySelector('.lightbox-prev').addEventListener('click', () => { currentIndex = (currentIndex - 1 + imagesArray.length) % imagesArray.length; update(); });
    lightbox.addEventListener('click', e => { if (e.target === lightbox) { lightbox.classList.remove('active'); document.body.style.overflow = ''; } });
    document.addEventListener('keydown', e => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'ArrowRight') { currentIndex = (currentIndex + 1) % imagesArray.length; update(); }
        if (e.key === 'ArrowLeft') { currentIndex = (currentIndex - 1 + imagesArray.length) % imagesArray.length; update(); }
        if (e.key === 'Escape') { lightbox.classList.remove('active'); document.body.style.overflow = ''; }
    });
}

function initInquiryForm() {
    const form = document.getElementById('inquiry-form');
    if (!form) return;
    document.getElementById('contactNumber')?.addEventListener('input', function() { this.value = this.value.replace(/[^\d]/g, ''); });
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const contactNumber = document.getElementById('contactNumber').value.trim();
        const destination = document.getElementById('destination').value;
        const travelDate = document.getElementById('travelDate').value;
        const visitors = document.getElementById('visitors').value;
        const message = document.getElementById('message').value.trim();
        let errors = [];
        if (!fullName) errors.push('Full name is required');
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email address');
        if (!contactNumber || !/^\d+$/.test(contactNumber)) errors.push('Contact number must contain numbers only');
        if (!destination) errors.push('Please select a destination');
        if (!travelDate) errors.push('Travel date is required');
        if (!visitors || parseInt(visitors) < 1) errors.push('Number of visitors must be at least 1');
        if (!message || message.length < 10) errors.push('Message is required (minimum 10 characters)');
        if (errors.length) {
            alert('Please fix:\n\n' + errors.join('\n'));
        } else {
            alert('✅ Inquiry submitted!\n\nDestination: ' + destination + '\nDate: ' + travelDate + '\nVisitors: ' + visitors);
            form.reset();
        }
    });
}