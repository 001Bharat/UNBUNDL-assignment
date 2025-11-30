document.getElementById("bookBtn").addEventListener("click", function() {
    document.getElementById("appointment-section").scrollIntoView({
        behavior: "smooth"
    });
});

document.querySelectorAll(".plus").forEach(button => {
    button.addEventListener("click", function() {

        const descId = this.getAttribute("aria-controls");
        const desc = document.getElementById(descId);

        const isOpen = this.getAttribute("aria-expanded") === "true";

        this.setAttribute("aria-expanded", !isOpen);

        if (isOpen) {
            desc.hidden = true;
            desc.classList.remove("show");
            this.classList.remove("active");
        } else {
            desc.hidden = false;
            desc.classList.add("show");
            this.classList.add("active");
        }
    });
});



const consultationButtons = document.querySelectorAll('.consultation-button');
const modal = document.getElementById('consultationModal');
const closeButton = document.querySelector('.close-btn');
const consultationForm = document.getElementById('consultationForm');
const successMessage = document.getElementById('successMessage');
const treatmentTypeElement = document.querySelector('.treatment-type');


consultationButtons.forEach(button => {
    button.addEventListener('click', function() {
        
        const card = this.closest('.service-card');
        const treatmentTitle = card.querySelector('h3').textContent;
        
        
        treatmentTypeElement.textContent = `Treatment: ${treatmentTitle}`;
        
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; 
    });
});


closeButton.addEventListener('click', function() {
    closeModal();
});


window.addEventListener('click', function(event) {
    if (event.target === modal) {
        closeModal();
    }
});


consultationForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        date: document.getElementById('date').value,
        message: document.getElementById('message').value,
        treatment: treatmentTypeElement.textContent,
        consent: document.getElementById('consent').checked
    };
    
    
    console.log('Form submitted with data:', formData);
    
   
    consultationForm.style.display = 'none';
    successMessage.style.display = 'block';
    
    
    setTimeout(function() {
        closeModal();
    }, 3000);
});


function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; 
    
    
    consultationForm.style.display = 'block';
    successMessage.style.display = 'none';
    consultationForm.reset();
}




const cityData = {
    "Delhi/NCR": {
        count: 190,
        clinics: [
            { name: "Clove Dental - Connaught Place", address: "A-15, Connaught Place, New Delhi" },
            { name: "Clove Dental - Saket", address: "D-12, Saket District Centre, New Delhi" },
            { name: "Clove Dental - Gurgaon", address: "Sector 56, Gurgaon, Haryana" },
            { name: "Clove Dental - Noida", address: "Sector 18, Noida, Uttar Pradesh" }
        ],
        mapImage: "images/delhi-map.png"
    },
    "Banglore": {
        count: 110,
        clinics: [
            { name: "Clove Dental - Indiranagar", address: "12th Main, Indiranagar, Bangalore" },
            { name: "Clove Dental - Koramangala", address: "5th Block, Koramangala, Bangalore" },
            { name: "Clove Dental - Whitefield", address: "ITPL Road, Whitefield, Bangalore" },
            { name: "Clove Dental - Jayanagar", address: "4th Block, Jayanagar, Bangalore" }
        ],
        mapImage: "images/bangalore-map.png"
    },
    "Mumbai": {
        count: 40,
        clinics: [
            { name: "Clove Dental - Bandra", address: "Linking Road, Bandra West, Mumbai" },
            { name: "Clove Dental - Andheri", address: "SV Road, Andheri West, Mumbai" },
            { name: "Clove Dental - Powai", address: "Hiranandani Gardens, Powai, Mumbai" },
            { name: "Clove Dental - Worli", address: "Worli Sea Face, Mumbai" }
        ],
        mapImage: "images/mumbai-map.png"
    },
    "Chennai": {
        count: 59,
        clinics: [
            { name: "Clove Dental - T. Nagar", address: "Usman Road, T. Nagar, Chennai" },
            { name: "Clove Dental - Adyar", address: "Lattice Bridge Road, Adyar, Chennai" },
            { name: "Clove Dental - Anna Nagar", address: "Shanthi Colony, Anna Nagar, Chennai" },
            { name: "Clove Dental - Velachery", address: "Velachery Main Road, Chennai" }
        ],
        mapImage: "images/chennai-map.png"
    },
    "Hyderabad": {
        count: 76,
        clinics: [
            { name: "Clove Dental - Banjara Hills", address: "Road No. 12, Banjara Hills, Hyderabad" },
            { name: "Clove Dental - Jubilee Hills", address: "Jubilee Hills Check Post, Hyderabad" },
            { name: "Clove Dental - Gachibowli", address: "Financial District, Gachibowli, Hyderabad" },
            { name: "Clove Dental - Secunderabad", address: "S.P. Road, Secunderabad" }
        ],
        mapImage: "images/hyderabad-map.png"
    },
    "Punjab": {
        count: 27,
        clinics: [
            { name: "Clove Dental - Chandigarh", address: "Sector 17, Chandigarh" },
            { name: "Clove Dental - Ludhiana", address: "Model Town, Ludhiana" },
            { name: "Clove Dental - Amritsar", address: "Hall Bazaar, Amritsar" },
            { name: "Clove Dental - Jalandhar", address: "Model Town, Jalandhar" }
        ],
        mapImage: "images/punjab-map.png"
    },
    "Pune": {
        count: 76,
        clinics: [
            { name: "Clove Dental - Koregaon Park", address: "North Main Road, Koregaon Park, Pune" },
            { name: "Clove Dental - Kalyani Nagar", address: "Kalyani Nagar, Pune" },
            { name: "Clove Dental - Viman Nagar", address: "Viman Nagar, Pune" },
            { name: "Clove Dental - Camp", address: "East Street, Camp, Pune" }
        ],
        mapImage: "images/pune-map.png"
    },
    "Ahmedabad": {
        count: 27,
        clinics: [
            { name: "Clove Dental - Satellite", address: "Satellite Road, Ahmedabad" },
            { name: "Clove Dental - Bodakdev", address: "S.G. Highway, Bodakdev, Ahmedabad" },
            { name: "Clove Dental - Prahlad Nagar", address: "Prahlad Nagar, Ahmedabad" },
            { name: "Clove Dental - Maninagar", address: "Maninagar, Ahmedabad" }
        ],
        mapImage: "images/ahmedabad-map.png"
    }
};


const cityCards = document.querySelectorAll('.city-card .city-card');
const cityModal = document.getElementById('cityModal');
const closeButton1 = document.querySelector('.close-btn');
const bookCityAppointmentBtn = document.getElementById('bookCityAppointment');
let selectedClinic = null;


cityCards.forEach(card => {
    card.addEventListener('click', function() {
        
        const cityName = this.querySelector('h4').textContent;
        
        
        const cityInfo = cityData[cityName];
        
        if (cityInfo) {
            
            document.getElementById('cityName').textContent = cityName;
            document.getElementById('clinicCount').textContent = `${cityInfo.count} clinics`;
            document.getElementById('cityNameInList').textContent = cityName;
            document.getElementById('cityNameInAppointment').textContent = cityName;
            
            
            const clinicListContainer = document.getElementById('clinicListContainer');
            clinicListContainer.innerHTML = '';
            
            cityInfo.clinics.forEach((clinic, index) => {
                const clinicItem = document.createElement('div');
                clinicItem.className = 'clinic-item';
                clinicItem.innerHTML = `
                    <input type="radio" name="clinic" id="clinic-${index}" class="clinic-radio" value="${clinic.name}">
                    <div class="clinic-info">
                        <h4>${clinic.name}</h4>
                        <p>${clinic.address}</p>
                    </div>
                `;
                
                clinicItem.addEventListener('click', function() {
                    
                    document.querySelectorAll('.clinic-item').forEach(item => {
                        item.classList.remove('selected');
                    });
                    
                    
                    this.classList.add('selected');
                    
                    
                    this.querySelector('.clinic-radio').checked = true;
                    
                    
                    selectedClinic = clinic.name;
                });
                
                clinicListContainer.appendChild(clinicItem);
            });
            
            
            document.getElementById('cityMap').src = cityInfo.mapImage;
            
            
            cityModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
            
            
            selectedClinic = null;
        }
    });
});


closeButton1.addEventListener('click', function() {
    closeModal();
});


window.addEventListener('click', function(event) {
    if (event.target === cityModal) {
        closeModal();
    }
});


bookCityAppointmentBtn.addEventListener('click', function() {
    if (selectedClinic) {
        
        const cityName = document.getElementById('cityName').textContent;
        
        
        closeModal();
        
       
        document.getElementById('appointment-section').scrollIntoView({
            behavior: 'smooth'
        });
        
       
        console.log(`Booking appointment at ${selectedClinic} in ${cityName}`);
    } else {
        
        const message = document.createElement('div');
        message.className = 'error-message';
        message.textContent = 'Please select a clinic to book an appointment';
        message.style.color = 'red';
        message.style.marginTop = '10px';
        message.style.textAlign = 'center';
        
        this.parentNode.appendChild(message);
        
        
        setTimeout(() => {
            message.remove();
        }, 3000);
    }
});


function closeModal() {
    cityModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    selectedClinic = null;
}
