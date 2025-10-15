from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Home API
@app.route("/api/home")
def home():
    return jsonify({
        "club_name": "DevOps & MLOps Club",
        "description": "Official website of the DevOps & MLOps club at KLE Technological University.",
        "contact_email": "devopsmlops.kletech@gmail.com",
        "location": "KLE Technological University, Hubballi, Karnataka, India"
    })

# Contact form API (placeholder)
@app.route("/api/contact", methods=["POST"])
def contact():
    data = request.json
    # For now just return the submitted data
    return jsonify({"status": "success", "data": data})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
