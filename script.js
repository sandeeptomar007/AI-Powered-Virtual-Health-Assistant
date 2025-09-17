//Google API//
const API_KEY = 'AIzaSyC-OKQdKYw0v5Q84LryIpqQ-NkV44bvTuc';
  
// Page Navigation
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Deactivate all navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Show the selected page
    document.getElementById(pageId).classList.add('active');

    // Activate the corresponding navigation link
    const activeLink = document.querySelector(`button[onclick="showPage('${pageId}')"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    // Initialize charts if on the statistics page
    if (pageId === 'stats') {
        setTimeout(initCharts, 100);
    }
}

// Function to smoothly scroll to the predictor section
function scrollToPredictor() {
    document.getElementById('predictor').scrollIntoView({ behavior: 'smooth' });
}

// Function to call the Google Gemini API for symptom analysis
async function callGeminiAPI() {
    const symptomInput = document.getElementById('symptomInput').value;
    const duration = document.getElementById('duration').value;
    const resultContainer = document.getElementById('result-container');

    if (!symptomInput) {
        resultContainer.innerHTML = '<p class="text-center text-red-500">Please enter your symptoms.</p>';
        return;
    }
    
//     async function callGeminiAPI() {
//     const symptomInput = document.getElementById('symptomInput').value;
//     const duration = document.getElementById('duration').value;
//     const resultContainer = document.getElementById('result-container');

//     if (!symptomInput) {
//         resultContainer.innerHTML = '<p class="text-center text-red-500">Please enter your symptoms.</p>';
//         return;
//     }

//     try {
//         const response = await fetch('https://generativelanguage.googleapis.com/v1beta2/models/gemini-pro:generateContent?key=YOUR_API_KEY', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify({
//                 contents: [{
//                     parts: [{
//                         text: `Symptoms: ${symptomInput}, Duration: ${duration}`
//                     }]
//                 }]
//             })
//         });

//         if (!response.ok) {
//             throw new Error(`API call failed with status: ${response.status}`);
//         }

//         const data = await response.json();
//         const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response received.';
//         resultContainer.innerHTML = `<p class="text-green-600">${reply}</p>`;
//     } catch (error) {
//         console.error('Error calling Gemini API:', error);
//         resultContainer.innerHTML = `<p class="text-red-500">Error: ${error.message}</p>`;
//     }
// }


    // Display loading state with a spinner
    resultContainer.innerHTML = `
        <div class="text-center text-blue-600">
            <div class="w-16 h-16 mx-auto mb-4 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p>Analyzing symptoms...</p>
        </div>
    `;

    // Prompt for the Gemini API
    const prompt = `
        You are a helpful AI assistant that provides general health information. You are not a medical professional.
        Based on the following symptoms and duration, provide a simple, general health assessment.
        Structure your response in markdown with these sections:
        - A short, general assessment.
        - A suggested severity level (Low, Moderate, High)
        - Simple, common home remedies (e.g., rest, hydration).
        - A strong, final disclaimer to **always consult a doctor**.

        Symptoms: ${symptomInput}
        Duration: ${duration}
    `;

    const requestBody = {
        contents: [
            {
                parts: [
                    {
                        text: prompt
                    }
                ]
            }
        ]
    };
    
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });
        
        if (!response.ok) {
            throw new Error(`API call failed with status: ${response.status}`);
        }

        const data = await response.json();
        const assessmentText = data.candidates[0].content.parts[0].text;
        
        // Display the results
        resultContainer.innerHTML = `<div class="prose max-w-none text-gray-800">${marked.parse(assessmentText)}</div>`;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        resultContainer.innerHTML = '<p class="text-center text-red-500">Failed to get an assessment. Please try again later.</p>';
    }
}

// Charts initialization and data handling
function initCharts() {
    // COVID-19 Chart
    const covidCtx = document.getElementById('covidChart').getContext('2d');
    new Chart(covidCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Global Cases',
                data: [500, 550, 600, 580, 620, 650],
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });

    // Disease Distribution Chart
    const diseaseCtx = document.getElementById('diseaseChart').getContext('2d');
    new Chart(diseaseCtx, {
        type: 'doughnut',
        data: {
            labels: ['Respiratory', 'Cardiovascular', 'Infectious', 'Mental Health', 'Other'],
            datasets: [{
                data: [35, 25, 20, 15, 5],
                backgroundColor: [
                    '#3b82f6',
                    '#ef4444',
                    '#10b981',
                    '#8b5cf6',
                    '#6b7280'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });

    // Update real-time stats (simulated)
    updateStats();
}

// Function to update the simulated stats
function updateStats() {
    // Simulated real-time updates
    setInterval(() => {
        const total = 650000000 + Math.floor(Math.random() * 1000);
        const recovered = 630000000 + Math.floor(Math.random() * 1000);
        const active = total - recovered;
        
        document.getElementById('totalCases').textContent = (total / 1000000).toFixed(1) + 'M+';
        document.getElementById('recovered').textContent = (recovered / 1000000).toFixed(1) + 'M+';
        document.getElementById('activeCases').textContent = (active / 1000000).toFixed(1) + 'M+';
    }, 5000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    showPage('home'); // Ensure the home page is active on initial load
});