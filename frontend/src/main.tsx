// Simple JavaScript test without React
console.log('JavaScript is running!');

const rootElement = document.getElementById('root');
console.log('Root element:', rootElement);

if (rootElement) {
  rootElement.innerHTML = `
    <div style="padding: 20px; font-family: Arial;">
      <h1>🎉 PRD AI Platform Test</h1>
      <p>JavaScript is working! The issue was with React, not the basic setup.</p>
      <p>Root element found successfully.</p>
    </div>
  `;
  console.log('Content injected successfully');
} else {
  document.body.innerHTML = '<div style="padding: 20px; color: red;">Root element not found!</div>';
}