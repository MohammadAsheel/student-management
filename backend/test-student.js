const axios = require('axios');

const testStudent = {
    name: 'John Doe',
    email: 'john.doe@example.com'
};

console.log('Sending student data:', testStudent);

axios.post('http://localhost:5001/api/students', testStudent)
    .then(response => {
        console.log('Success:', response.data);
    })
    .catch(error => {
        console.error('Error:', error.response ? error.response.data : error.message);
    });