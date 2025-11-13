// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optional: Unobserve after animation to improve performance
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Phone numbers stored in obfuscated format to avoid bot scraping
// Numbers are reversed and base64 encoded
const encodedNumbers = {
    paridah: 'ODA5NzUwNzMxMDYr',
    asmaa: 'MzczMDI0NDkxMDYr'
};

// Decode phone number
function decodePhone(encoded) {
    try {
        // Decode: base64 decode, then reverse
        const decoded = atob(encoded);
        return decoded.split('').reverse().join('');
    } catch (e) {
        return '';
    }
}

// Initialize contact links with phone numbers
function initContactLinks() {
    const contactLinks = document.querySelectorAll('.contact-link[data-contact]');
    contactLinks.forEach(link => {
        const contactType = link.getAttribute('data-contact');
        const encoded = encodedNumbers[contactType];
        if (encoded) {
            const phoneNumber = decodePhone(encoded);
            link.href = `tel:${phoneNumber}`;
            const numberSpan = link.querySelector('.contact-number');
            if (numberSpan) {
                numberSpan.textContent = phoneNumber;
            }
        }
    });
}

// Observe all elements with fade-in class
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(element => {
        observer.observe(element);
    });

    // Initialize contact links
    initContactLinks();
});

// Function to generate and download calendar file
function downloadCalendar() {
    // Event details
    const eventTitle = 'Majlis Bertandang - Zaid & Muna';
    const eventDate = '20260214'; // February 14, 2026
    const startTime = '110000'; // 11:00 AM
    const endTime = '160000'; // 4:00 PM
    const location = 'Rumah Abang Jamil, Masai';

    const description = `Majlis Bertandang

Dengan penuh kesyukuran ke hadrat Ilahi, kami sekeluarga menjemput anda untuk bersama-sama meraikan majlis bertandang sebagai permulaan perjalanan menuju alam perkahwinan.

Zaid Huda & Normunawwarah Sanaludin

Aturcara:
11:00 AM - Permulaan majlis

Hubungi:
Paridah (ibu) - +60137057908
Asmaa (kakak) - +60194420373

#ZaidLiMuna`;

    // Format dates for ICS (YYYYMMDDTHHMMSS)
    const dtStart = `${eventDate}T${startTime}`;
    const dtEnd = `${eventDate}T${endTime}`;
    const dtStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    // Create ICS file content
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Muna & Zaid//Engagement Event//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
UID:${Date.now()}@munalizaid
DTSTAMP:${dtStamp}
DTSTART:${dtStart}
DTEND:${dtEnd}
SUMMARY:${eventTitle}
DESCRIPTION:${description.replace(/\n/g, '\\n')}
LOCATION:${location}
STATUS:CONFIRMED
SEQUENCE:0
END:VEVENT
END:VCALENDAR`;

    // Create blob and download
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'Majlis_Bertandang_Zaid_Muna.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
}
