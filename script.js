const notifications = document.getElementById('notifications');

const toastDetails = {
    success: {
        icon: 'fa-circle-check',
        title: 'ACCESS_GRANTED',
        text: 'Data decrypted successfully.',
    },
    error: {
        icon: 'fa-circle-xmark',
        title: 'SYSTEM_FAILURE',
        text: 'Critical breach detected.',
    },
    warning: {
        icon: 'fa-triangle-exclamation',
        title: 'CAUTION_REQUIRED',
        text: 'Unauthorized access attempt.',
    },
    info: {
        icon: 'fa-circle-info',
        title: 'DATA_SYNC',
        text: 'Updating neural networks...',
    }
}

function showToast(type) {
    const { icon, title, text } = toastDetails[type];


    const alert = document.createElement('div');
    alert.className = `alert-box ${type}`;

    alert.innerHTML = `
        <div class="alert-icon"><i class="fa-solid ${icon}"></i></div>
        <div class="alert-content">
            <h4>${title}</h4>
            <p>${text}</p>
        </div>
        <i class="fa-solid fa-xmark close-toast" onclick="removeToast(this.parentElement)"></i>
        <div class="progress progress-active"></div>
    `;


    notifications.appendChild(alert);


    setTimeout(() => {
        removeToast(alert);
    }, 4000);
}

function removeToast(alert) {
    alert.classList.add('hide');

    setTimeout(() => {
        alert.remove();
    }, 400);
}