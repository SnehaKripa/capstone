from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests (for dev)

@app.route('/')
def home():
    return "Backend Running Successfully!"

@app.route('/predict', methods=['POST'])
def predict():
    # Dummy data - replace with real logic
    return jsonify({
        "temperature": 78,
        "humidity": 62,
        "uv_index": 3
    })

if __name__ == '__main__':
    # Debug mode & run on port 5000
    app.run(debug=True, host='0.0.0.0', port=5000)
