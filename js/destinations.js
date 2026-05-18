const destinations = [
    {
        id: 1,
        name: "Enchanted River",
        municipality: "Hinatuan",
        category: "Waterfall",
        image: "./images/enchanted_river.jpg",
        shortDescription: "A mystical sapphire-colored deep spring river flowing into the Philippine Sea, believed to be guarded by supernatural beings.",
        fullDescription: "The Hinatuan Enchanted River, also known as the Hinatuan Sacred River, is a stunning deep spring river located in Barangay Talisay, Hinatuan, Surigao del Sur. It is roughly 24m (80 feet) deep with an underground cave system first explored in 1999. The river's unusual sapphire and jade colors captivate visitors worldwide. Since 2017, swimming in the main pool has been restricted to preserve its unique ecosystem.",
        location: "Barangay Talisay, Hinatuan, Surigao del Sur",
        activities: ["Sightseeing", "Photography", "Fish Feeding (scheduled)", "Nature Appreciation", "Swimming (designated area)"],
        bestTimeToVisit: "November to May (dry season for clearer waters)",
        entranceFee: "Environmental fee: PHP 50-100",
        openingHours: "Open daily, 6:00 AM - 5:00 PM",
        travelTips: "Visit early morning to avoid crowds. Life jackets available for rent. Hire a habal-habal from Hinatuan town proper.",
        pageUrl: "destination-enchanted-river.html"
    },
    {
        id: 2,
        name: "Tinuy-an Falls",
        municipality: "Bislig City",
        category: "Waterfall",
        image: "./images/tinuyan.jpg",
        shortDescription: "Often called the 'Niagara Falls of the Philippines,' standing 55 meters high and spanning 95 meters wide.",
        fullDescription: "Tinuy-an Falls in Bislig City stands approximately 55 meters high and spans 95 meters wide, making it one of the widest waterfalls in the country. The falls feature three tiers with the main cascade creating a stunning curtain of white water. Bamboo rafts are available for visitors to get closer to the falls.",
        location: "Bislig City, Surigao del Sur",
        activities: ["Swimming", "Bamboo Rafting", "Photography", "Picnicking", "Nature Trekking"],
        bestTimeToVisit: "November to May (dry season for better access)",
        entranceFee: "PHP 50-100 environmental fee",
        openingHours: "Open daily, 6:00 AM - 5:00 PM",
        travelTips: "Bamboo rafts available for rent. Bring waterproof bags for electronics. Accessible by habal-habal from Bislig City.",
        pageUrl: "destination-tinuyan-falls.html"
    },
    {
        id: 3,
        name: "Britania Group of Islands",
        municipality: "San Agustin",
        category: "Island",
        image: "./images/britania.jpg",
        shortDescription: "A cluster of 24 coral islands and islets set against iridescent Pacific waters, perfect for island hopping adventures.",
        fullDescription: "The Britania Group of Islands in San Agustin is a breathtaking cluster of 24 coral islands and islets. Popular stops include Naked Island, Boslon Island, Hagonoy Island, and Panglangagan Island, each offering powdery white sand and crystal-clear waters.",
        location: "San Agustin, Surigao del Sur",
        activities: ["Island Hopping", "Swimming", "Snorkeling", "Beach Relaxation", "Photography"],
        bestTimeToVisit: "March to May (calm seas and clear skies)",
        entranceFee: "Boat rental: PHP 1500-2500 (shared options available)",
        openingHours: "Daylight hours, 6:00 AM - 4:00 PM",
        travelTips: "Boats available at Britania port. Bring snorkeling gear, sunscreen, and drinking water. Tours typically take 4-6 hours.",
        pageUrl: "destination-britania-islands.html"
    },
    {
        id: 4,
        name: "Cagwait White Beach",
        municipality: "Cagwait",
        category: "Beach",
        image: "./images/cagwait.jpg",
        shortDescription: "A pristine white sand beach with a charming laid-back atmosphere, perfect for swimming and relaxation.",
        fullDescription: "Cagwait White Beach features powdery white sand stretching along crystal-clear Pacific waters. Visitors enjoy swimming, sunbathing, beach volleyball, and picnicking. The area maintains a charming, laid-back atmosphere away from commercialized tourism.",
        location: "Cagwait, Surigao del Sur",
        activities: ["Swimming", "Sunbathing", "Beach Volleyball", "Picnicking", "Photography"],
        bestTimeToVisit: "March to May (dry season with calm waters)",
        entranceFee: "PHP 20-30 environmental fee",
        openingHours: "Open daily, daylight hours",
        travelTips: "Accessible by van from Tandag City. Bring swimwear and snacks. Best visited as a day trip.",
        pageUrl: "destination-cagwait-beach.html"
    },
    {
        id: 5,
        name: "Laswitan Falls and Lagoon",
        municipality: "Cortes",
        category: "Adventure",
        image: "./images/laswitan.webp",
        shortDescription: "A unique natural wonder where powerful ocean waves crash over rock formations into calm natural lagoons.",
        fullDescription: "Laswitan Falls and Lagoon in Cortes features powerful Pacific Ocean waves crashing over a 20-foot rock formation into calm natural lagoons. Three distinct lagoons offer different swimming experiences framed by dramatic seawater sprays.",
        location: "Cortes, Surigao del Sur",
        activities: ["Swimming", "Photography", "Wave Watching", "Sightseeing", "Relaxation"],
        bestTimeToVisit: "November to May (when waves are strongest)",
        entranceFee: "PHP 30-50 environmental fee",
        openingHours: "Daylight hours, best during high tide",
        travelTips: "Visit during high tide. Wear aqua shoes for rocky areas. Accessible by habal-habal from Cortes town.",
        pageUrl: "destination-laswitan-lagoon.html"
    },
    {
        id: 6,
        name: "Hinatuan Municipality",
        municipality: "Hinatuan",
        category: "Historical Site",
        image: "./images/hinatuan.jpg",
        shortDescription: "Home to the world-famous Enchanted River and Bogac Cold Spring, the crown jewel of Surigao del Sur tourism.",
        fullDescription: "Hinatuan is the most well-known municipality in Surigao del Sur, home to the Enchanted River and Bogac Cold Spring. The town offers rich cultural heritage, local seafood restaurants, and serves as a gateway to northern provincial attractions.",
        location: "Hinatuan, Surigao del Sur",
        activities: ["River Exploration", "Spring Swimming", "Cultural Tours", "Photography", "Local Cuisine"],
        bestTimeToVisit: "November to May",
        entranceFee: "Varies by attraction",
        openingHours: "Attractions open during daylight hours",
        travelTips: "Stay overnight for early morning Enchanted River visit. Try fresh seafood at local restaurants.",
        pageUrl: "destination-hinatuan.html"
    }
];

// Global variables to track current filter and search
let currentFilter = 'All';
let currentSearchTerm = '';

function filterAndSearchDestinations() {
    let filtered = destinations;
    
    // Apply category filter
    if (currentFilter !== 'All') {
        filtered = filtered.filter(d => d.category === currentFilter);
    }
    
    // Apply search filter (name, municipality, or category)
    if (currentSearchTerm.trim() !== '') {
        const searchLower = currentSearchTerm.toLowerCase().trim();
        filtered = filtered.filter(d => 
            d.name.toLowerCase().includes(searchLower) ||
            d.municipality.toLowerCase().includes(searchLower) ||
            d.category.toLowerCase().includes(searchLower)
        );
    }
    
    displayDestinations(filtered);
}

function displayDestinations(destArray) {
    const container = document.getElementById('destinations-container');
    if (!container) return;
    container.innerHTML = '';
    if (destArray.length === 0) {
        container.innerHTML = '<div class="col-12 text-center py-5"><h4 class="text-muted">No destinations found</h4><p>Try adjusting your search or filter criteria</p></div>';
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

function initSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            currentSearchTerm = e.target.value;
            filterAndSearchDestinations();
        });
    }
}

function initFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.category;
            filterAndSearchDestinations();
        });
    });
}

function initDestinations() {
    const container = document.getElementById('destinations-container');
    if (!container) return;
    // Reset search and filter
    currentFilter = 'All';
    currentSearchTerm = '';
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';
    const allFilterBtn = document.querySelector('.filter-btn[data-category="All"]');
    if (allFilterBtn) allFilterBtn.classList.add('active');
    displayDestinations(destinations);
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