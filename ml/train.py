"""
Train LearnPulse ML Models & Export Parameters
1. LogisticRegression / GradientBoosting for pass probability
2. KMeans (k=4) for Learner Archetypes
3. LinearRegression for score trends
4. Bayesian Knowledge Tracing defaults
Exports parameters to ml/model.json and saves models to ml/models.joblib.
"""
import os
import json
import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression, LinearRegression
from sklearn.cluster import KMeans
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, roc_auc_score, confusion_matrix
import joblib

def train():
    csv_path = 'ml/synthetic_attempts.csv'
    if not os.path.exists(csv_path):
        import generate_synthetic_data
        generate_synthetic_data.generate()

    df = pd.read_csv(csv_path)

    # 1. Pass Probability Classifier
    feature_cols = [
        'mcq_easy_pct', 'mcq_inter_pct', 'mcq_diff_pct',
        'coding_pass_rate', 'avg_seconds_per_q', 'attempts_count',
        'lecture_watched', 'assignment_done'
    ]
    X = df[feature_cols]
    y = df['next_module_pass']

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    clf = LogisticRegression(max_iter=1000)
    clf.fit(X_train, y_train)

    y_pred = clf.predict(X_test)
    y_prob = clf.predict_proba(X_test)[:, 1]

    acc = accuracy_score(y_test, y_pred)
    roc = roc_auc_score(y_test, y_prob)
    cm = confusion_matrix(y_test, y_pred).tolist()

    print(f"[Classifier] Accuracy: {acc:.3f}, ROC-AUC: {roc:.3f}")
    print(f"[Classifier] Confusion Matrix: {cm}")

    # 2. KMeans Archetype Clustering
    kmeans_features = ['avg_seconds_per_q', 'overall_score', 'coding_pass_rate', 'mcq_diff_pct']
    X_km = df[kmeans_features]
    kmeans = KMeans(n_clusters=4, random_state=42, n_init=10)
    kmeans.fit(X_km)

    # Sort centroids by overall score and avg time to match labels
    centroids = kmeans.cluster_centers_.tolist()

    # 3. Linear Regression for score trends
    # predict overall score from (mcq_easy, attempts, lecture, assignment)
    X_trend = df[['mcq_easy_pct', 'attempts_count', 'lecture_watched', 'assignment_done']]
    y_trend = df['overall_score']
    reg = LinearRegression()
    reg.fit(X_trend, y_trend)

    # Export to model.json for TS runtime fallback
    export_payload = {
        "version": "1.0.0",
        "generated_at": pd.Timestamp.now().isoformat(),
        "description": "Exported ML parameters from synthetic training for student performance prediction and archetype classification",
        "logistic_regression": {
            "features": feature_cols,
            "coefficients": [round(c, 4) for c in clf.coef_[0].tolist()],
            "intercept": round(float(clf.intercept_[0]), 4),
            "metrics": {
                "accuracy": round(float(acc), 3),
                "roc_auc": round(float(roc), 3)
            }
        },
        "kmeans_archetypes": {
            "feature_names": kmeans_features,
            "archetypes": {
                "Sprinter": {
                    "centroid": [round(x, 1) for x in centroids[0]],
                    "description": "Fast-paced learner with high conceptual velocity, occasionally skimming tricky edge cases.",
                    "badge": "⚡ Sprinter"
                },
                "Deep Diver": {
                    "centroid": [round(x, 1) for x in centroids[1]],
                    "description": "Methodical thinker who examines every test case thoroughly before committing code.",
                    "badge": "🌊 Deep Diver"
                },
                "Steady Climber": {
                    "centroid": [round(x, 1) for x in centroids[2]],
                    "description": "Consistent, disciplined student who progresses steadily with robust retention.",
                    "badge": "🧗 Steady Climber"
                },
                "Guesser at Risk": {
                    "centroid": [round(x, 1) for x in centroids[3]],
                    "description": "Speeding through questions with insufficient deliberation, prone to conceptual slips.",
                    "badge": "⚠️ Guesser at Risk"
                }
            }
        },
        "bkt_defaults": {
            "p_init": 0.25,
            "p_learn": 0.22,
            "p_guess": 0.25,
            "p_slip": 0.10
        },
        "linear_regression_score_trend": {
            "slope": round(float(reg.coef_[0]), 2),
            "intercept": round(float(reg.intercept_), 2)
        }
    }

    with open('ml/model.json', 'w', encoding='utf-8') as f:
        json.dump(export_payload, f, indent=2)

    # Save models with joblib
    joblib.dump({'clf': clf, 'kmeans': kmeans, 'reg': reg}, 'ml/models.joblib')
    print("Saved models to ml/models.joblib and exported ml/model.json successfully.")

if __name__ == '__main__':
    train()
