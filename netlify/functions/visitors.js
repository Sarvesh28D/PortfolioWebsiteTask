// Netlify Function: Get Visitor Count
// This function runs serverlessly on Netlify

const fs = require('fs');
const path = require('path');

// Store visitor count in environment or file
let visitorsPath = null;

try {
  // Try to use /tmp for temporary storage
  visitorsPath = path.join('/tmp', 'visitors.json');
} catch (e) {
  console.error('Error setting up visitors path:', e);
}

function getOrInitVisitors() {
  try {
    if (visitorsPath && fs.existsSync(visitorsPath)) {
      const data = JSON.parse(fs.readFileSync(visitorsPath, 'utf8'));
      return data.count || 0;
    }
  } catch (e) {
    console.warn('Could not read visitors file:', e);
  }
  return 0;
}

function saveVisitors(count) {
  try {
    if (visitorsPath) {
      fs.writeFileSync(visitorsPath, JSON.stringify({ count, updated_at: new Date().toISOString() }, null, 2));
    }
  } catch (e) {
    console.warn('Could not save visitors file:', e);
  }
}

exports.handler = async (event, context) => {
  // Enable CORS
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };

  // Handle preflight
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: ''
    };
  }

  try {
    const count = getOrInitVisitors() + 1;
    saveVisitors(count);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ count })
    };
  } catch (error) {
    console.error('Visitor counter error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Failed to update counter', count: 0 })
    };
  }
};
