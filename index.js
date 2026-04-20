let myPolls = [];
let activeTemplate = "";

// Handles Social Login Buttons
function socialAuth(provider) {
    console.log("Logged in via " + provider);
    launchApp(provider + " User");
}

function login() {
    const id = document.getElementById('login-id').value;
    if(id.trim() !== "") launchApp(id);
    else alert("Please enter a username.");
}

function launchApp(userName) {
    document.getElementById('auth-wrapper').style.display = 'none';
    document.getElementById('app-shell').style.display = 'flex';
    goHome();
}

// Logo Click Logic
function goHome() {
    showView('workspace');
}

function showView(viewId) {
    document.querySelectorAll('.view-section').forEach(s => s.style.display = 'none');
    document.getElementById('view-' + viewId).style.display = 'block';
    
    // Header title update
    const titles = { 'workspace': 'My Workspace', 'templates': 'Select a Template', 'builder': 'Form Builder' };
    document.getElementById('view-title').innerText = titles[viewId] || 'Workspace';

    // Sidebar active state
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    if(viewId === 'workspace') document.getElementById('nav-workspace').classList.add('active');
    
    if(viewId === 'workspace') renderPolls();
}

function startCreator(type) {
    activeTemplate = type;
    document.getElementById('builder-type-label').innerText = "New " + type + " Poll";
    showView('builder');
}

function addOptionField() {
    const container = document.getElementById('options-container');
    const input = document.createElement('input');
    input.type = "text";
    input.className = "poll-option";
    input.placeholder = "New Option";
    container.appendChild(input);
}

function savePoll() {
    const title = document.getElementById('poll-title-input').value;
    const options = Array.from(document.querySelectorAll('.poll-option'))
                         .map(i => i.value).filter(v => v !== "");

    if(!title || options.length < 2) return alert("Add a title and at least 2 options.");

    myPolls.push({ id: Date.now(), title, type: activeTemplate, options });
    
    // Reset builder inputs
    document.getElementById('poll-title-input').value = "";
    document.getElementById('options-container').innerHTML = '<input type="text" class="poll-option" placeholder="Option 1"><input type="text" class="poll-option" placeholder="Option 2">';
    
    showView('workspace');
}

function renderPolls() {
    const list = document.getElementById('poll-list');
    const empty = document.getElementById('empty-state');
    
    if(myPolls.length === 0) {
        list.innerHTML = "";
        empty.style.display = "block";
    } else {
        empty.style.display = "none";
        list.innerHTML = myPolls.map(poll => `
            <div style="background:#fff; padding:20px; border-radius:10px; border:1px solid #e1e4e8;">
                <span style="font-size:0.7rem; color:blue; font-weight:bold;">${poll.type}</span>
                <h3>${poll.title}</h3>
                <p>${poll.options.length} options created</p>
                <button class="btn-outline" onclick="alert('Link copied to clipboard!')">Share Link</button>
            </div>
        `).join('');
    }
}

function logout() { location.reload(); }