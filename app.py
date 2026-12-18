
from flask import Flask, render_template, request, jsonify
import random

app = Flask(__name__)

participants = []
winners = []

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/participants", methods=["GET", "POST", "DELETE"])
def manage_participants():
    global participants, winners

    if request.method == "GET":
        return jsonify({
            "participants": participants,
            "winners": winners
        })

    if request.method == "POST":
        data = request.get_json()
        name = data.get("name", "").strip()

        if not name:
            return jsonify({"error": "Enter a name."}), 400

        if name.lower() in [p.lower() for p in participants]:
            return jsonify({"error": "Name already exists."}), 400

        participants.append(name)

        return jsonify({
            "participants": participants,
            "winners": winners
        })

    participants = []
    winners = []

    return jsonify({
        "participants": participants,
        "winners": winners
    })

@app.route("/api/draw", methods=["POST"])
def draw_winner():
    remaining = [p for p in participants if p not in winners]

    if not remaining:
        return jsonify({"error": "No participants available."}), 400

    winner = random.choice(remaining)
    winners.append(winner)

    return jsonify({"winner": winner})

if __name__ == "__main__":
    app.run(debug=True)
