import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
import joblib

# 1. Create a synthetic dataset for training (Realistic values for N-P-K-Temp-Hum-pH-Rain)
# In a real scenario, you'd use 'Crop_recommendation.csv' from Kaggle
data = {
    'N': [90, 85, 60, 74, 78, 40, 20, 100, 110, 10],
    'P': [42, 58, 55, 35, 42, 70, 30, 40, 50, 20],
    'K': [43, 41, 44, 40, 42, 19, 30, 20, 30, 50],
    'temperature': [20.8, 22.6, 23.0, 26.4, 20.1, 23.6, 25.1, 28.5, 29.1, 15.0],
    'humidity': [82.0, 80.3, 82.3, 80.1, 81.6, 60.3, 65.2, 70.1, 75.0, 40.0],
    'ph': [6.5, 7.0, 7.8, 6.9, 7.6, 5.5, 6.1, 6.2, 5.8, 5.0],
    'rainfall': [202.9, 226.6, 263.9, 242.8, 262.7, 100.2, 90.1, 150.0, 180.0, 50.0],
    'label': ['rice', 'rice', 'rice', 'rice', 'rice', 'maize', 'maize', 'maize', 'maize', 'wheat']
}

# Duplicate data to have enough for a demo model
df = pd.DataFrame(data)
df = pd.concat([df] * 50, ignore_index=True) 

# 2. Features and Target
X = df[['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']]
y = df['label']

# 3. Train Model
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# 4. Save the model
joblib.dump(model, 'ml/model.pkl')
print("Model trained and saved as ml/model.pkl")
