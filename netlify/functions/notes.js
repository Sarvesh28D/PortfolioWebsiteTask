// Netlify Function: Get Notes/Resources
// Returns list of notes from environment variable or default list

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
    // You can populate this from environment or hardcode
    const notes = [
      {
        id: 1,
        subject: 'Digital Communication',
        title: 'Digital Communication Notes',
        link: 'https://example.com/notes/digital-comm.pdf',
        sizeMB: 2.3,
        created_at: new Date('2024-01-15').toISOString()
      },
      {
        id: 2,
        subject: 'Microprocessors',
        title: 'Microprocessors Study Guide',
        link: 'https://example.com/notes/microprocessors.pdf',
        sizeMB: 1.8,
        created_at: new Date('2024-01-10').toISOString()
      }
    ];

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ notes })
    };
  } catch (error) {
    console.error('Notes fetch error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Failed to fetch notes', notes: [] })
    };
  }
};
