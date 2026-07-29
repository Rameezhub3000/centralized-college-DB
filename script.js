const API_BASE = 'http://localhost:5000/api';
const reportSelect = document.getElementById('reportSelect');
const loadBtn = document.getElementById('loadBtn');
const output = document.getElementById('output');

const endpointMap = {
    'students': '/students',
    'faculty': '/faculty',
    'courses': '/courses',
    'enrollments': '/enrollments',
    'attendance': '/attendance',
    'results': '/results',
    'department': '/reports/department',
    'semester-summary': '/reports/semester-summary',
    'course-enrollment-stats': '/reports/course-enrollment-stats',
    'highest-marks': '/reports/highest-marks',
    'avg-marks-per-dept': '/reports/avg-marks-per-dept',
    'perfect-attendance': '/reports/perfect-attendance',
    'student-scores': '/reports/student-scores',
    'faculty-course-students': '/reports/faculty-course-students',
    'attendance-report': '/reports/attendance-report'
};

async function fetchReport(endpoint) {
    try {
        const res = await fetch(`${API_BASE}${endpoint}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
    } catch (err) {
        output.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
        return null;
    }
}

function renderTable(data, title) {
    if (!data || data.length === 0) {
        output.innerHTML = `<p>No data found for ${title}.</p>`;
        return;
    }
    const cols = Object.keys(data[0]);
    let html = `<h3>${title}</h3><table><thead><tr>`;
    cols.forEach(c => html += `<th>${c}</th>`);
    html += '</tr></thead><tbody>';
    data.forEach(row => {
        html += '<tr>';
        cols.forEach(c => {
            let val = row[c] ?? '';
            if (typeof val === 'object') val = JSON.stringify(val);
            html += `<td>${val}</td>`;
        });
        html += '</tr>';
    });
    html += '</tbody></table>';
    output.innerHTML = html;
}

loadBtn.addEventListener('click', async () => {
    const selected = reportSelect.value;
    const endpoint = endpointMap[selected];
    if (!endpoint) return;
    const data = await fetchReport(endpoint);
    if (data) {
        const title = reportSelect.options[reportSelect.selectedIndex].text;
        renderTable(data, title);
    }
});

window.addEventListener('DOMContentLoaded', () => loadBtn.click());