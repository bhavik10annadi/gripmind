from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.json
    msg = data.get("message", "").lower()
    
    # Python-based logic to handle different questions
    if "hello" in msg or "hi" in msg:
        reply = "Hello! I'm the GripMind assistant. Ask me about our 3D library or how to print tools!"
    elif "print" in msg:
        reply = "To print these tools, you'll need an STL file and a slicer like Cura. Most items take 1-2 hours."
    elif "pencil" in msg:
        reply = "The assistive pencil grip is one of our most popular tools for students with arthritis."
    else:
        reply = f"I'm learning more about '{msg}' every day! Check the 3D Library for specific tools."

    return jsonify({"reply": reply})

if __name__ == '__main__':
    app.run(debug=True, port=5000)