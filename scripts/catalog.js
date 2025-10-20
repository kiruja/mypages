document.addEventListener('DOMContentLoaded', function() {
    // Get elements
    const selectedDateElement = document.getElementById('selectedDate');
    const subjectSelect = document.getElementById('subject');
    const timeSlotSelect = document.getElementById('timeSlot');
    const classDetails = document.getElementById('classDetails');
    const teacherNameElement = document.getElementById('teacherName');
    const availabilityElement = document.getElementById('availability');
    const meetLinkElement = document.getElementById('meetLink');
    const ratingElement = document.getElementById('rating');
    const bookButton = document.getElementById('bookButton');
    const shareButton = document.getElementById('shareButton');

    // Mock data for teachers and class details
    const teachers = {
        'ELA': { name: 'Ms. Sarah Johnson', rating: 4.8 },
        'Math': { name: 'Mr. David Chen', rating: 4.9 },
        'Physics': { name: 'Dr. Robert Smith', rating: 4.7 },
        'Chemistry': { name: 'Dr. Emily Brown', rating: 4.6 },
        'Bio': { name: 'Dr. Michael Wilson', rating: 4.8 },
        'Spanish': { name: 'Sra. Isabella García', rating: 4.9 },
        'Computers': { name: 'Mr. James Anderson', rating: 4.7 },
        'Engineering': { name: 'Dr. Lisa Martinez', rating: 4.8 }
    };

    // Get the selected date from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const selectedDate = urlParams.get('date');
    
    if (selectedDate) {
        const date = new Date(selectedDate);
        selectedDateElement.textContent = date.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    }

    // Class booking data (mock)
    let bookings = {};

    // Enable time slot selection when subject is selected
    subjectSelect.addEventListener('change', function() {
        timeSlotSelect.disabled = !this.value;
        classDetails.style.display = 'none';
    });

    // Show class details when time slot is selected
    timeSlotSelect.addEventListener('change', function() {
        if (this.value && subjectSelect.value) {
            showClassDetails(subjectSelect.value, this.value);
        } else {
            classDetails.style.display = 'none';
        }
    });

    function showClassDetails(subject, timeSlot) {
        const teacher = teachers[subject];
        const bookingKey = `${selectedDate}-${subject}-${timeSlot}`;
        const currentBookings = bookings[bookingKey] || 0;
        const maxCapacity = 10;

        // Update teacher name
        teacherNameElement.textContent = teacher.name;

        // Update availability
        availabilityElement.textContent = `${currentBookings}/${maxCapacity} students booked`;
        availabilityElement.className = currentBookings >= maxCapacity ? 'full' : 'available';

        // Update meet link
        meetLinkElement.href = `https://meet.google.com/${generateMeetCode()}`;
        meetLinkElement.textContent = 'Join Google Meet';

        // Update rating
        ratingElement.innerHTML = generateRatingStars(teacher.rating);

        // Update book button state
        bookButton.disabled = currentBookings >= maxCapacity;
        bookButton.textContent = currentBookings >= maxCapacity ? 'Class Full' : 'Book Class';

        // Show class details
        classDetails.style.display = 'block';
    }

    function generateMeetCode() {
        // Generate a random 3-part meet code
        const chars = 'abcdefghijklmnopqrstuvwxyz';
        const generatePart = () => {
            let part = '';
            for (let i = 0; i < 3; i++) {
                part += chars[Math.floor(Math.random() * chars.length)];
            }
            return part;
        };
        return `${generatePart()}-${generatePart()}-${generatePart()}`;
    }

    function generateRatingStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '⭐';
        }
        if (hasHalfStar) {
            stars += '½';
        }
        stars += ` ${rating}/5`;
        
        return stars;
    }

    // Handle booking
    bookButton.addEventListener('click', function() {
        const subject = subjectSelect.value;
        const timeSlot = timeSlotSelect.value;
        const bookingKey = `${selectedDate}-${subject}-${timeSlot}`;
        
        if (!bookings[bookingKey]) {
            bookings[bookingKey] = 0;
        }
        
        if (bookings[bookingKey] < 10) {
            bookings[bookingKey]++;
            showClassDetails(subject, timeSlot);
            alert('Class booked successfully!');
        } else {
            alert('Sorry, this class is full.');
        }
    });

    // Handle sharing
    shareButton.addEventListener('click', function() {
        const subject = subjectSelect.value;
        const timeSlot = timeSlotSelect.value;
        const shareText = `Join me for ${subject} class on ${selectedDateElement.textContent} at ${timeSlotSelect.options[timeSlotSelect.selectedIndex].text}!`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Join My Class',
                text: shareText,
                url: window.location.href
            }).catch(console.error);
        } else {
            // Fallback to copying to clipboard
            navigator.clipboard.writeText(shareText + ' ' + window.location.href)
                .then(() => alert('Share link copied to clipboard!'))
                .catch(console.error);
        }
    });
});