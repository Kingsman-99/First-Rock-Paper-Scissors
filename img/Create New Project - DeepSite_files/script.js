
document.addEventListener('DOMContentLoaded', function() {
    feather.replace();

    const cloneForm = document.getElementById('cloneForm');
    const paymentContainer = document.getElementById('paymentContainer');
    const resultContainer = document.getElementById('resultContainer');
    const resultContent = document.getElementById('resultContent');
    const cloneDisplay = document.getElementById('cloneDisplay');
    const cloneName = document.getElementById('cloneName');
    const cloneStatus = document.getElementById('cloneStatus');
    const chatArea = document.getElementById('chatArea');
    const platformSelect = document.getElementById('platform');
    const whatsappFields = document.getElementById('whatsappFields');
    const facebookFields = document.getElementById('facebookFields');
    
    // Platform selection handler
    platformSelect.addEventListener('change', function() {
        if (this.value === 'whatsapp') {
            whatsappFields.classList.remove('hidden');
            facebookFields.classList.add('hidden');
            document.getElementById('phone').required = true;
            document.getElementById('facebookEmail').required = false;
        } else if (this.value === 'facebook') {
            whatsappFields.classList.add('hidden');
            facebookFields.classList.remove('hidden');
            document.getElementById('phone').required = false;
            document.getElementById('facebookEmail').required = true;
        } else {
            whatsappFields.classList.add('hidden');
            facebookFields.classList.add('hidden');
        }
    });

    if (cloneForm) {
        cloneForm.addEventListener('submit', handleFormSubmit);
    }

    function handleFormSubmit(e) {
        e.preventDefault();
        
        const platform = document.getElementById('platform').value;
        let target, country;
        
        if (platform === 'whatsapp') {
            target = document.getElementById('phone').value;
            country = document.getElementById('country').value;
        } else {
            target = document.getElementById('facebookEmail').value;
            country = 'N/A';
        }
// Show loading state
        resultContainer.classList.add('hidden');
        const submitButton = cloneForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.innerHTML;
        submitButton.innerHTML = '<i data-feather="loader" class="animate-spin mr-2"></i> Processing...';
        feather.replace();
        
        // Simulate API call with timeout
        setTimeout(() => {
            submitButton.innerHTML = originalButtonText;
            feather.replace();
            paymentContainer.classList.remove('hidden');
            
            setupPaymentMethods();
            setupPayNowButton(phoneNumber, country);
            
            resultContainer.scrollIntoView({ behavior: 'smooth' });
        }, 2000);
    }

    function setupPaymentMethods() {
        const paymentMethods = document.querySelectorAll('.payment-method');
        const creditCardForm = document.getElementById('creditCardForm');
        
        paymentMethods.forEach(method => {
            method.addEventListener('click', () => {
                paymentMethods.forEach(m => m.classList.remove('selected'));
                method.classList.add('selected');
                
                if (method.querySelector('i').getAttribute('data-feather') === 'credit-card') {
                    creditCardForm.classList.remove('hidden');
                } else {
                    creditCardForm.classList.add('hidden');
                }
            });
        });
    }

    function setupPayNowButton(phoneNumber, country) {
        document.getElementById('payNowBtn').addEventListener('click', () => {
            const payBtn = document.getElementById('payNowBtn');
            const originalPayText = payBtn.innerHTML;
            payBtn.innerHTML = '<i data-feather="loader" class="animate-spin mr-2"></i> Processing Payment...';
            payBtn.disabled = true;
            feather.replace();
            
            setTimeout(() => {
                paymentContainer.classList.add('hidden');
                showResults(phoneNumber, country);
                payBtn.innerHTML = originalPayText;
                payBtn.disabled = false;
                feather.replace();
            }, 2000);
        });
    }
    function showResults(target, country, platform) {
        const cloneId = platform === 'whatsapp' 
            ? `WA-${Math.floor(Math.random() * 10000)}` 
            : `FB-${Math.floor(Math.random() * 10000)}`;
            
        resultContent.innerHTML = `
            <div class="flex items-center mb-4">
                <div class="w-10 h-10 rounded-full ${platform === 'whatsapp' ? 'bg-green-100' : 'bg-blue-100'} dark:${platform === 'whatsapp' ? 'bg-green-900' : 'bg-blue-900'} flex items-center justify-center mr-3">
                    <i data-feather="${platform === 'whatsapp' ? 'message-square' : 'facebook'}" class="${platform === 'whatsapp' ? 'text-green-500' : 'text-blue-500'}"></i>
                </div>
                <h3 class="text-lg font-medium">${platform === 'whatsapp' ? 'WhatsApp' : 'Facebook'} Clone Ready!</h3>
            </div>
            <p>Payment successful! Clone generated for:</p>
            <p class="font-medium mt-1">${target}</p>
            ${platform === 'whatsapp' ? `<p class="mt-2">Country: ${getCountryName(country)}</p>` : ''}
            <p class="mt-2">Clone ID: ${cloneId}</p>
            <p class="mt-4 text-green-500"><i data-feather="check-circle" class="inline mr-1"></i> Full access granted</p>
            <div class="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <h4 class="font-medium mb-2">Next Steps:</h4>
                <ol class="list-decimal list-inside text-sm space-y-1">
                    <li>Access the clone dashboard</li>
                    <li>Monitor messages and activity</li>
                    <li>Export data as needed</li>
                </ol>
            </div>
        `;
        resultContainer.classList.remove('hidden');
        
        if (platform === 'whatsapp') {
            cloneDisplay.classList.remove('hidden');
            cloneName.textContent = `+${target.replace(/\D/g, '')}`;
            cloneStatus.textContent = 'online';
            generateSampleChat();
        } else {
            cloneDisplay.classList.add('hidden');
        }
}

    function getCountryName(code) {
        const countries = {
            'US': 'United States',
            'UK': 'United Kingdom',
            'IN': 'India',
            'BR': 'Brazil',
            'DE': 'Germany',
            'NG': 'Nigeria'
        };
        return countries[code] || code;
    }
    function generateSampleChat() {
        const messages = [
            { text: "Hey there! I'm using WhatsApp.", incoming: true, time: "12:30 PM" },
            { text: "This is your cloned account.", incoming: true, time: "12:31 PM" },
            { text: "Who is this?", incoming: false, time: "12:32 PM" },
            { text: "It's you... from another device!", incoming: true, time: "12:33 PM" },
            { text: "All messages and calls are visible here.", incoming: true, time: "12:34 PM" },
            { text: "You can also send messages as this account.", incoming: true, time: "12:35 PM" }
        ];
chatArea.innerHTML = '';
        
        messages.forEach(msg => {
            const messageDiv = document.createElement('div');
            messageDiv.className = `flex mb-4 ${msg.incoming ? 'justify-start' : 'justify-end'}`;
            
            messageDiv.innerHTML = `
                <div class="${msg.incoming ? 'bg-gray-200 dark:bg-gray-600' : 'bg-primary-500 text-white'} rounded-lg py-2 px-4 max-w-xs">
                    <p>${msg.text}</p>
                    <p class="text-xs mt-1 text-right ${msg.incoming ? 'text-gray-500 dark:text-gray-300' : 'text-primary-100'}">${msg.time}</p>
                </div>
            `;
            
            chatArea.appendChild(messageDiv);
        });
        
        chatArea.scrollTop = chatArea.scrollHeight;
    }
});