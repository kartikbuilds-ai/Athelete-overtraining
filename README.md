# Athelete-overtraining
# AI-Based Athlete Overtraining Risk Prediction System

An AI/ML-powered athlete monitoring project that analyses training patterns, recovery indicators, and physiological parameters to estimate the risk of overtraining.

## Overview

The **AI-Based Athlete Overtraining Risk Prediction System** explores the application of machine learning in sports and fitness analytics.

It uses athlete-related training, recovery, and physiological data to identify patterns associated with overtraining. The system combines machine learning models with a Flask backend and an interactive web interface to generate an overtraining risk prediction.

The objective is to demonstrate how data-driven analysis can support athlete workload monitoring and recovery awareness.

## Key Features

- **Overtraining Risk Prediction:** Estimates overtraining risk using athlete-related data.
- **Training Load Analysis:** Considers weekly training hours, intensity, and workload variation.
- **Recovery Monitoring:** Incorporates rest hours, sleep quality, and nutrition indicators.
- **Physiological Indicators:** Uses heart rate, heart rate variability, cortisol, testosterone, and CK-level inputs.
- **Interactive Web Interface:** Collects information through a multi-step athlete assessment form.
- **Risk Index:** Returns a model-generated risk index expressed as a percentage.
- **Flask API Integration:** Connects the frontend with the trained machine learning model.

## Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Machine Learning | XGBoost, Random Forest, Logistic Regression |
| Data Processing | Pandas, NumPy |
| Data Visualization | Matplotlib, Seaborn |
| Backend | Flask, Flask-CORS |
| Frontend | HTML, CSS, JavaScript |
| Model Persistence | Joblib |

## Machine Learning Approach

Multiple classification algorithms are explored in the project:

1. **XGBoost Classifier:** Used for the primary overtraining prediction workflow.
2. **Random Forest Classifier:** Explored as an alternative classification approach.
3. **Logistic Regression:** Explored as a baseline classification model.

The XGBoost workflow uses an 80:20 training-testing split with stratification.

Model evaluation includes:
- Accuracy
- ROC-AUC score
- Classification report
- Confusion matrix
- Feature importance analysis

## Dataset

The project dataset contains **600 records and 16 columns**.

The dataset includes the following attributes:

- Age
- Training Hours Per Week
- Training Intensity
- Rest Hours Per Week
- Sleep Quality Score
- Resting Heart Rate
- Heart Rate Variability
- Cortisol Level
- Testosterone Level
- CK Level
- Mood Score
- Reaction Time
- Training Load Variation
- Injury History
- Nutrition Score
- Overtraining (Target Variable)

The target variable represents the overtraining classification.

## Project Workflow

1. **Data Exploration:** Examine the dataset, distributions, missing values, and relationships between variables.
2. **Data Analysis:** Explore correlations and patterns associated with the overtraining target.
3. **Model Development:** Train and experiment with different classification algorithms.
4. **Model Evaluation:** Analyse model performance using classification metrics and visualizations.
5. **Model Serialization:** Save the trained XGBoost model and expected feature columns using Joblib.
6. **Backend Integration:** Load the saved model through Flask and expose a prediction endpoint.
7. **Frontend Integration:** Collect athlete information and send it to the backend for prediction.

## Application Architecture

```text
        ATHLETE INPUT
              |
              v
      WEB INTERFACE
      HTML / CSS / JS
              |
              v
       FLASK REST API
         /predict
              |
              v
      DATA PREPROCESSING
              |
              v
       TRAINED XGBOOST
           MODEL
              |
              v
       RISK PREDICTION
              |
              v
        RESULTS DISPLAY
```

## Project Structure

```text
Athlete-Overtraining-Prediction/
│
├── injury jupyter data/
│   ├── app.py
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── data.csv
│   ├── xgboost_risk_model.pkl
│   ├── model_columns.pkl
│   │
│   ├── athlete overtraining prediction.ipynb
│   ├── trained_XGBoots.ipynb
│   ├── trained_Random_forest.ipynb
│   └── trained_logistic_regression.ipynb
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/kartikbuilds-ai/Athelete-overtraining.git
```

### 2. Navigate to the application directory

```bash
cd "Athelete-overtraining/injury jupyter data"
```

### 3. Install dependencies

```bash
pip install flask flask-cors pandas numpy xgboost scikit-learn joblib matplotlib seaborn
```

### 4. Start the Flask backend

```bash
python app.py
```

The backend runs locally at:

```text
http://127.0.0.1:5000
```

### 5. Open the frontend

Open `index.html` in your browser to access the athlete assessment interface.

Ensure the Flask backend is running before submitting the assessment.

## API Endpoint

**POST** `/predict`

The backend accepts athlete-related input in JSON format and returns:

- Prediction status
- Prediction class
- Model-generated risk index

Example response:

```json
{
  "status": "success",
  "prediction_class": 1,
  "risk_index": 72.45
}
```

*Illustrative response format; the numerical value is not a reported model result.*

## Future Improvements

- Further optimize model performance and evaluate generalization.
- Improve preprocessing and feature engineering.
- Add athlete-specific historical training analysis.
- Introduce visual dashboards for workload and recovery trends.
- Improve deployment and application accessibility.

## Disclaimer

This project is intended for educational and experimental purposes. Its predictions are not medical diagnoses and should not replace professional medical or sports-science assessments.

## Author

**Kartik Sharma**

GitHub: [@kartikbuilds-ai](https://github.com/kartikbuilds-ai)
