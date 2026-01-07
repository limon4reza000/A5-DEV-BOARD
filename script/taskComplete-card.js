// current date card
document.getElementById("current-date").innerHTML =
  new Date().toLocaleDateString('en-US', { weekday: 'short' }) +
  ",<br><strong>" +
  new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric'
  }) +
  "</strong>";



// card 1
document.getElementById('shopEase-btn')
    .addEventListener('click', function (event) {
        event.preventDefault();
        const taskCountEl = document.getElementById('task-count');
        const completedEl = document.getElementById('count-increment');
        const button = document.getElementById('shopEase-btn');
        const taskHistory = document.getElementById('task-history');
        const taskTitle = "Fix Mobile Button Issue";

        alert("Board Update Successfully");

        const now = new Date();
        const time = now.toLocaleTimeString();

        const historyItem = document.createElement('div');
        historyItem.className =
            "bg-[#F4F7FF] p-4 rounded-lg text-sm text-[#00303C]";
        historyItem.innerText =
            `You have completed the task ${taskTitle} at ${time}`;

        let taskCount = parseInt(taskCountEl.innerText);
        let completed = parseInt(completedEl.innerText);
        taskCount--;
        completed++;

        function formatNumber(num) {
            if (num < 10) {
                return '0' + num;
            } else {
                return num;
            }
        }

        taskCountEl.innerText = formatNumber(taskCount);
        completedEl.innerText = formatNumber(completed);
        taskHistory.appendChild(historyItem);

        button.disabled = true;
        button.classList.add('bg-gray-300', 'cursor-not-allowed');
        button.innerText = "Completed";
    });


// card 2
document.getElementById('cloudSync-btn')
    .addEventListener('click', function (event) {
        event.preventDefault();
        const taskCountEl = document.getElementById('task-count');
        const completedEl = document.getElementById('count-increment');
        const button = document.getElementById('cloudSync-btn');
        const taskHistory = document.getElementById('task-history');
        const taskTitle = "Add Dark Mode";

        alert("Board Update Successfully");
        const now = new Date();
        const time = now.toLocaleTimeString();

        const historyItem = document.createElement('div');
        historyItem.className =
            "bg-[#F4F7FF] p-4 rounded-lg text-sm text-[#00303C]";
        historyItem.innerText =
            `You have completed the task ${taskTitle} at ${time}`;

        let taskCount = parseInt(taskCountEl.innerText);
        let completed = parseInt(completedEl.innerText);
        taskCount--;
        completed++;

        function formatNumber(num) {
            if (num < 10) {
                return '0' + num;
            } else {
                return num;
            }
        }

        taskCountEl.innerText = formatNumber(taskCount);
        completedEl.innerText = formatNumber(completed);
        taskHistory.appendChild(historyItem);

        button.disabled = true;
        button.classList.add('bg-gray-300', 'cursor-not-allowed');
        button.innerText = "Completed";
    });

// card 3
document.getElementById('swiftPay-btn')
    .addEventListener('click', function (event) {
        event.preventDefault();
        const taskCountEl = document.getElementById('task-count');
        const completedEl = document.getElementById('count-increment');
        const button = document.getElementById('swiftPay-btn');
        const taskHistory = document.getElementById('task-history');
        const taskTitle = "Optimize Home page";

        alert("Board Update Successfully");

        const now = new Date();
        const time = now.toLocaleTimeString();

        const historyItem = document.createElement('div');
        historyItem.className =
            "bg-[#F4F7FF] p-4 rounded-lg text-sm text-[#00303C]";
        historyItem.innerText =
            `You have completed the task ${taskTitle} at ${time}`;

        let taskCount = parseInt(taskCountEl.innerText);
        let completed = parseInt(completedEl.innerText);
        taskCount--;
        completed++;

        function formatNumber(num) {
            if (num < 10) {
                return '0' + num;
            } else {
                return num;
            }
        }

        taskCountEl.innerText = formatNumber(taskCount);
        completedEl.innerText = formatNumber(completed);
        taskHistory.appendChild(historyItem);

        button.disabled = true;
        button.classList.add('bg-gray-300', 'cursor-not-allowed');
        button.innerText = "Completed";
    });

// card 4
document.getElementById('meta-btn')
    .addEventListener('click', function (event) {
        event.preventDefault();
        const taskCountEl = document.getElementById('task-count');
        const completedEl = document.getElementById('count-increment');
        const button = document.getElementById('meta-btn');
        const taskHistory = document.getElementById('task-history');
        const taskTitle = "Add new emoji 🤲";

        alert("Board Update Successfully");

        const now = new Date();
        const time = now.toLocaleTimeString();

        const historyItem = document.createElement('div');
        historyItem.className =
            "bg-[#F4F7FF] p-4 rounded-lg text-sm text-[#00303C]";
        historyItem.innerText =
            `You have completed the task ${taskTitle} at ${time}`;

        // convert to number
        let taskCount = parseInt(taskCountEl.innerText);
        let completed = parseInt(completedEl.innerText);
        taskCount--;
        completed++;

        function formatNumber(num) {
            if (num < 10) {
                return '0' + num;
            } else {
                return num;
            }
        }

        taskCountEl.innerText = formatNumber(taskCount);
        completedEl.innerText = formatNumber(completed);
        taskHistory.appendChild(historyItem);

        button.disabled = true;
        button.classList.add('bg-gray-300', 'cursor-not-allowed');
        button.innerText = "Completed";
    });

// card 5
document.getElementById('googleLLC-btn')
    .addEventListener('click', function (event) {
        event.preventDefault();
        const taskCountEl = document.getElementById('task-count');
        const completedEl = document.getElementById('count-increment');
        const button = document.getElementById('googleLLC-btn');
        const taskHistory = document.getElementById('task-history');
        const taskTitle = "Integrate OpenAI API";

        alert("Board Update Successfully");

        const now = new Date();
        const time = now.toLocaleTimeString();

        const historyItem = document.createElement('div');
        historyItem.className =
            "bg-[#F4F7FF] p-4 rounded-lg text-sm text-[#00303C]";
        historyItem.innerText =
            `You have completed the task ${taskTitle} at ${time}`;

        let taskCount = parseInt(taskCountEl.innerText);
        let completed = parseInt(completedEl.innerText);
        taskCount--;
        completed++;

        function formatNumber(num) {
            if (num < 10) {
                return '0' + num;
            } else {
                return num;
            }
        }

        taskCountEl.innerText = formatNumber(taskCount);
        completedEl.innerText = formatNumber(completed);
        taskHistory.appendChild(historyItem);

        button.disabled = true;
        button.classList.add('bg-gray-300', 'cursor-not-allowed');
        button.innerText = "Completed";
    });

// card 6
document.getElementById('glassDoor-btn')
    .addEventListener('click', function (event) {
        event.preventDefault();
        const taskCountEl = document.getElementById('task-count');
        const completedEl = document.getElementById('count-increment');
        const button = document.getElementById('glassDoor-btn');
        const taskHistory = document.getElementById('task-history');
        const taskTitle = "Improve Job searching";

        alert("Board Update Successfully");

        const now = new Date();
        const time = now.toLocaleTimeString();

        const historyItem = document.createElement('div');
        historyItem.className =
            "bg-[#F4F7FF] p-4 rounded-lg text-sm text-[#00303C]";
        historyItem.innerText =
            `You have completed the task ${taskTitle} at ${time}`;

        let taskCount = parseInt(taskCountEl.innerText);
        let completed = parseInt(completedEl.innerText);
        taskCount--;
        completed++;

        function formatNumber(num) {
            if (num < 10) {
                return '0' + num;
            } else {
                return num;
            }
        }

        taskCountEl.innerText = formatNumber(taskCount);
        completedEl.innerText = formatNumber(completed);
        taskHistory.appendChild(historyItem);

        button.disabled = true;
        button.classList.add('bg-gray-300', 'cursor-not-allowed');
        button.innerText = "Completed";

    });


// Clear History btn
document.getElementById('clear-history-btn')
    .addEventListener('click', function (event) {
        event.preventDefault();
        const taskHistory = document.getElementById('task-history');

        taskHistory.innerHTML = "";
    });
