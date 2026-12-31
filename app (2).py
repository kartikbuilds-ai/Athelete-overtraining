from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd

app = Flask(__name__)
CORS(app) 

# Load your trained XGBoost model and the exact feature columns
model = joblib.load('xgboost_risk_model.pkl')
model_columns = joblib.load('model_columns.pkl')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        # 1. Receive data from the frontend
        data = request.json
        
        # 2. FOOLPROOF COLUMN MATCHING
        # This converts both your model columns and HTML keys to lowercase without spaces
        # Guaranteeing a perfect match (e.g., 'trainingHours' maps to 'Training Hours' or 'TrainingHoursPerWeek')
        normalized_to_actual = {
            col.lower().replace(" ", "").replace("_", ""): col 
            for col in model_columns
        }
        
        mapped_data = {}
        for key, value in data.items():
            clean_key = key.lower().replace(" ", "").replace("_", "")
            # We map the incoming data to the EXACT string the XGBoost model expects
            if clean_key in normalized_to_actual:
                exact_col_name = normalized_to_actual[clean_key]
                mapped_data[exact_col_name] = value
            elif "perweek" not in clean_key: 
                # Catch edge cases for Kaggle columns like "TrainingHoursPerWeek"
                fallback_key = clean_key + "perweek"
                if fallback_key in normalized_to_actual:
                    exact_col_name = normalized_to_actual[fallback_key]
                    mapped_data[exact_col_name] = value
                # Catch edge cases for Kaggle columns like "SleepQualityScore"
                elif clean_key + "score" in normalized_to_actual:
                    exact_col_name = normalized_to_actual[clean_key + "score"]
                    mapped_data[exact_col_name] = value

        # 3. Convert mapped data into a Pandas DataFrame
        df_input = pd.DataFrame([mapped_data])
        
        # 4. Handle Categorical Data (One-Hot Encoding if applicable)
        df_input = pd.get_dummies(df_input)
        
        # 5. Reindex to guarantee the final shape perfectly matches the training data
        df_input = df_input.reindex(columns=model_columns, fill_value=0)
        
        # 6. Execute Machine Learning Inference (Wrapped in int/float for JSON serialization)
        prediction = int(model.predict(df_input)[0])
        probability = float(model.predict_proba(df_input)[0][1]) 
        
        # Calculate final risk index (0-100%)
        risk_index = round(probability * 100, 2)
        
        return jsonify({
            'status': 'success',
            'prediction_class': prediction,
            'risk_index': risk_index
        })

    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 400

if __name__ == '__main__':
    # Hugging Face requires host 0.0.0.0 and port 7860
    app.run(host='0.0.0.0', port=7860)