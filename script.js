document.addEventListener('DOMContentLoaded', () => {
    const testButton = document.getElementById('testButton');
    const resultDiv = document.getElementById('result');

    testButton.addEventListener('click', async() => {
        try {
            const response = await fetch('http://localhost:3000/api/test');
            const data = await response.json();
            resultDiv.textContent = data.message;
            resultDiv.style.backgroundColor = '#dff0d8';
            resultDiv.style.color = '#3c763d';
            resultDiv.style.padding = '10px';
        } catch (error) {
            resultDiv.textContent = 'Error connecting to backend';
            resultDiv.style.backgroundColor = '#f2dede';
            resultDiv.style.color = '#a94442';
            resultDiv.style.padding = '10px';
        }
    });
});