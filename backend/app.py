from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import (
    JWTManager, create_access_token,
    jwt_required, get_jwt_identity
)
from werkzeug.security import generate_password_hash, check_password_hash
from tensorflow.keras.models import load_model
from tensorflow.keras.applications.resnet50 import preprocess_input
from PIL import Image
import numpy as np
import sqlite3
import io
from datetime import timedelta, datetime

app = Flask(__name__)
CORS(app)

# 🔐 JWT CONFIG
app.config["JWT_SECRET_KEY"] = "super-secret-key"
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(hours=6)

jwt = JWTManager(app)

# 🧠 Load Model
model = load_model("model_blood_group_detection_lenet.keras")

CLASSES = ["A+", "A-", "AB+", "AB-", "B+", "B-", "O+", "O-"]

# 🗄️ Database
def get_db():
    return sqlite3.connect("users.db", check_same_thread=False)

def init_db():
    db = get_db()
    cur = db.cursor()
    cur.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE,
            password TEXT
        )
    """)
    cur.execute("""
        CREATE TABLE IF NOT EXISTS predictions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT,
            blood_group TEXT,
            created_at TEXT
        )
    """)
    db.commit()

init_db()

# 🖼️ Image preprocessing
def preprocess_image(image_bytes):
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    image = image.resize((224, 224))
    arr = np.array(image)
    arr = np.expand_dims(arr, axis=0)
    return preprocess_input(arr)

# � PUBLIC PREDICTION (NO LOGIN REQUIRED)
from flask_jwt_extended import verify_jwt_in_request

@app.route("/predict", methods=["POST"])
def predict():
    file = request.files.get("file")
    if not file:
        return jsonify({"error": "No file"}), 400

    img = preprocess_image(file.read())
    preds = model.predict(img)
    idx = int(np.argmax(preds))

    blood_group = CLASSES[idx]
    confidence = float(np.max(preds))

    # ✅ OPTIONAL JWT CHECK
    try:
        verify_jwt_in_request(optional=True)
        user = get_jwt_identity()

        if user:
            db = get_db()
            db.execute(
                """
                INSERT INTO predictions (username, blood_group, created_at)
                VALUES (?, ?, ?)
                """,
                (
                    user,
                    blood_group,
                    datetime.now().strftime("%Y-%m-%d %H:%M:%S")
                )
            )
            db.commit()
    except:
        pass

    return jsonify({
        "blood_group": blood_group,
        "confidence": confidence
    })

# 🧑 REGISTER
@app.route("/register", methods=["POST"])
def register():
    data = request.json
    hashed = generate_password_hash(data["password"])

    try:
        db = get_db()
        db.execute(
            "INSERT INTO users (username, password) VALUES (?, ?)",
            (data["username"], hashed)
        )
        db.commit()
        return jsonify({"msg": "Registered successfully"})
    except:
        return jsonify({"error": "User already exists"}), 409

# 🔐 LOGIN
@app.route("/login", methods=["POST"])
def login():
    data = request.json
    db = get_db()
    cur = db.execute(
        "SELECT password FROM users WHERE username = ?",
        (data["username"],)
    )
    user = cur.fetchone()

    if not user or not check_password_hash(user[0], data["password"]):
        return jsonify({"error": "Invalid credentials"}), 401

    token = create_access_token(identity=data["username"])
    return jsonify({
        "access_token": token,
        "username": data["username"]
    })

# 📊 DASHBOARD (JWT REQUIRED)
@app.route("/history", methods=["GET"])
@jwt_required()
def history():
    user = get_jwt_identity()
    db = get_db()
    rows = db.execute(
        "SELECT blood_group, created_at FROM predictions WHERE username = ? ORDER BY created_at DESC",
        (user,)
    ).fetchall()

    return jsonify([
        {"blood_group": r[0], "date": r[1]} for r in rows
    ])

if __name__ == "__main__":
    app.run(debug=True)
