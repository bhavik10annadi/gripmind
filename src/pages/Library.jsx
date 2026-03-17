export default function Library() {
  const tools = [
    { 
      name: "Jar Opener", 
      url: "https://www.thingiverse.com/thing:1105233",
      desc: "A simple tool to open jars with less grip strength." 
    },
    { 
      name: "Pencil Grip", 
      url: "https://www.printables.com/model/493801-assistive-pencil-grip",
      desc: "An assistive grip for easier writing." 
    },
    { 
      name: "Utensil Holder", 
      url: "https://www.printables.com/model/936667-flexible-cuff-utensil-holder",
      desc: "Helps hold eating utensils securely." 
    }
  ];

  return (
    <div style={{ padding: '40px', maxWidth: '1000px', margin: 'auto', textAlign: 'center' }}>
      <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '10px' }}>3D Library</h1>
      <p style={{ marginBottom: '40px', color: '#666' }}>Simple 3D printed tools to help with daily tasks.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        {tools.map((tool, i) => (
          <div key={i} style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{tool.name}</h2>
            <p style={{ margin: '15px 0', minHeight: '50px' }}>{tool.desc}</p>
            <a 
              href={tool.url} 
              target="_blank" 
              rel="noreferrer" 
              style={{ 
                display: 'block', 
                backgroundColor: '#f0f0f0', 
                border: '1px solid #999', 
                padding: '10px', 
                textDecoration: 'none', 
                color: 'black', 
                borderRadius: '5px',
                fontWeight: 'bold'
              }}
            >
              Open Link
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
