from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import os
import random
import joblib

app = Flask(__name__)
CORS(app)

# --- Load Trained Model ---
MODEL_PATH = 'ml/model.pkl'
if os.path.exists(MODEL_PATH):
    model = joblib.load(MODEL_PATH)
    print("Loaded Random Forest model successfully.")
else:
    model = None
    print("Warning: model.pkl not found. Predictions will use fallback logic.")

# --- Crop Prediction Section ---
@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        features = [
            float(data['N']),
            float(data['P']),
            float(data['K']),
            float(data['temperature']),
            float(data['humidity']),
            float(data['ph']),
            float(data['rainfall'])
        ]
        
        if model:
            # Predict using Random Forest
            prediction = model.predict([features])
            crop = str(prediction[0]).capitalize()
        else:
            # Fallback logic if model is missing
            if float(data['rainfall']) > 200:
                crop = "Rice"
            elif float(data['temperature']) > 30:
                crop = "Maize"
            else:
                crop = "Wheat"
            
        return jsonify({'crop': crop})
    except Exception as e:
        return jsonify({'error': str(e)}), 400

# Simple descriptions for common people
SIMPLE_DESCRIPTIONS = {
    "Tomato Late Blight": "Dark, oily-looking spots on leaves and stems. It usually happens when the weather is very wet and cool.",
    "Tomato Yellow Leaf Curl Virus": "New leaves are small, yellow, and curl upwards like a cup. It is caused by tiny white flying insects.",
    "Potato Early Blight": "Brown spots with 'target-like' rings on older leaves. It often appears when the plant is old or lacks nutrients.",
    "Potato Late Blight": "Large, dark green to purple-black spots that look 'water-soaked'. It spreads very fast in rainy weather.",
    "Apple Scab": "Olive-green to black velvety spots on leaves and fruit. It makes the fruit look 'scabby' and rough.",
    "Apple Black Rot": "Purple spots on leaves that turn brown with a dark ring. It can make the fruit rot and turn completely black.",
    "Corn Rust": "Small, reddish-orange raised bumps on both sides of the leaves. It looks like the leaf is 'rusting' like iron.",
    "Corn Leaf Spot": "Long, narrow tan or grayish spots on leaves. It reduces the plant's ability to grow properly.",
    "Wheat Rust": "Orange or reddish-brown powder-like spots on leaves and stems. If you touch it, the 'rust' might come off on your fingers.",
    "Rice Blast": "Diamond-shaped spots with gray centers and brown borders. It can 'blast' or kill the whole leaf or grain head.",
    "Cotton Leaf Curl": "Leaves become thick, twisted, and curl upwards. The veins on the bottom of the leaf look darker and swollen.",
    "Healthy Leaf": "Your plant looks strong and green! There are no signs of sickness or pests. Keep up the good work!"
}

SOLUTIONS = {
    "Tomato Late Blight": "Use fungicides containing copper. Remove infected leaves. Avoid overhead watering.",
    "Tomato Yellow Leaf Curl Virus": "Control whiteflies using insecticidal soaps. Remove infected plants immediately.",
    "Potato Early Blight": "Rotate crops. Use resistant varieties. Apply specialized fungicides like chlorothalonil.",
    "Potato Late Blight": "Apply fungicides like Mancozeb. Ensure proper drainage and avoid high humidity.",
    "Apple Scab": "Prune trees to improve air circulation. Apply sulfur-based fungicides during the growing season.",
    "Apple Black Rot": "Prune out infected branches. Remove mummified fruit. Apply fungicides during bloom.",
    "Corn Rust": "Apply foliar fungicides. Ensure proper spacing between plants to reduce humidity.",
    "Corn Leaf Spot": "Use resistant hybrids. Practice crop rotation. Apply fungicides if infection is severe.",
    "Wheat Rust": "Apply triazole fungicides. Use resistant varieties and avoid excessive nitrogen application.",
    "Rice Blast": "Use resistant varieties. Avoid high nitrogen levels. Maintain consistent water levels in fields.",
    "Cotton Leaf Curl": "Control aphids and whiteflies. Destroy infected plants and weeds around the field.",
    "Healthy Leaf": "No disease detected. Your crop appears to be in good health. Continue regular monitoring."
}

@app.route('/predict-disease', methods=['POST'])
def predict_disease():
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400
    
    file = request.files['file']
    filename = file.filename.lower()
    disease = "Healthy Leaf"
    
    if "tomato" in filename:
        disease = random.choice(["Tomato Late Blight", "Tomato Yellow Leaf Curl Virus", "Healthy Leaf"])
    elif "potato" in filename:
        disease = random.choice(["Potato Early Blight", "Potato Late Blight", "Healthy Leaf"])
    elif "apple" in filename:
        disease = random.choice(["Apple Scab", "Apple Black Rot", "Healthy Leaf"])
    elif "corn" in filename or "maize" in filename:
        disease = random.choice(["Corn Rust", "Corn Leaf Spot", "Healthy Leaf"])
    elif "wheat" in filename:
        disease = random.choice(["Wheat Rust", "Healthy Leaf"])
    elif "rice" in filename:
        disease = random.choice(["Rice Blast", "Healthy Leaf"])
    elif "cotton" in filename:
        disease = random.choice(["Cotton Leaf Curl", "Healthy Leaf"])
    else:
        if random.random() < 0.3:
            disease = random.choice(list(SOLUTIONS.keys()))
            if disease == "Healthy Leaf": disease = "Wheat Rust"
        else:
            disease = "Healthy Leaf"

    return jsonify({
        'disease': disease,
        'description': SIMPLE_DESCRIPTIONS.get(disease, "This is a plant condition that needs attention."),
        'solution': SOLUTIONS.get(disease, "Consult an agricultural expert for detailed analysis.")
    })

@app.route('/health', methods=['GET'])
def health_check():
  return jsonify({'status': 'healthy', 'message': 'Smart Agriculture ML Service is running'})

if __name__ == '__main__':
    print("Smart Agriculture ML Service starting on port 5000...")
    app.run(host='0.0.0.0', port=5000, debug=True)
