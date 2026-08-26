

document.addEventListener('DOMContentLoaded', () => {
    let scheduleData = {};
    const gridContainer = document.getElementById('schedule-grid');
    const filterButtons = document.querySelectorAll('.day-btn');

    // Fetch JSON Data
    fetch('assets/js/schedule.json')
        .then(response => {
            if (!response.ok) throw new Error('Failed to load JSON schedule');
            return response.json();
        })
        .then(data => {
            scheduleData = data;
            // Render Monday by default
            renderSchedule('monday');
        })
        .catch(error => {
            console.error('Error fetching schedule:', error);
            gridContainer.innerHTML = '<p>Unable to load schedule at this time.</p>';
        });

    // Render cards to the grid
    function renderSchedule(day) {
        gridContainer.innerHTML = ''; 

        const dayShows = scheduleData[day] || [];

        if (dayShows.length === 0) {
            gridContainer.innerHTML = '<p>No shows scheduled for this day.</p>';
            return;
        }

        dayShows.forEach(show => {
            const cardHTML = `
                <div class="col-4 col-6-medium col-12-small schedule-card" data-day="${day}">
                    <a href="${show.link}" class="image fit" target="_blank" rel="noopener noreferrer">
                        <img src="${show.img}" alt="${show.title}" loading="lazy">
                    </a>
                    <div class="album-info">
                        <h3>${show.title}</h3>
                        <div class="time-block">
                            <strong>Featured Time:</strong><br>${show.time}
                        </div>
                    </div>
                </div>
            `;
            gridContainer.insertAdjacentHTML('beforeend', cardHTML);
        });
    }

    // Handle day filter button clicks
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const selectedDay = button.getAttribute('data-day');
            renderSchedule(selectedDay);
        });
    });
});


