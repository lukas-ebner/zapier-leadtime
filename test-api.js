const apiKey = 'a575acccdb6b02b957a08450f1cc16237adbdf4f3a49668ffeb1c989aab4facf';

fetch('https://leadtime.app/api/public/workspace/details', {
  headers: {
    'Authorization': `Bearer ${apiKey}`,
    'Accept': 'application/json'
  }
})
.then(res => res.json())
.then(data => console.log('✅ Success:', JSON.stringify(data, null, 2)))
.catch(err => console.error('❌ Error:', err));
