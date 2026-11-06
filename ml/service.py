"""
LearnPulse Python ML Microservice
FastAPI service providing real-time inference:
- POST /analyze
- GET /health
"""
import os
import json
import math
from typing import List, Dict, Optional, Any
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="LearnPulse Student Analytics Engine", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model weights from model.json
MODEL_PATH = os.path.join(os.path.dirname(__file__), "model.json")
try:
    with open(MODEL_PATH, "r", encoding="utf-8") as f:
        MODEL_CONFIG = json.load(f)
except Exception as e:
    MODEL_CONFIG = {}

class AttemptInput(BaseModel):
    score: float
    totalPoints: float
    passed: bool
    breakdown: Optional[Dict[str, Any]] = None
    timePerQuestion: Optional[List[float]] = []
    conceptMastery: Optional[List[Dict[str, Any]]] = []
    lectureWatched: Optional[bool] = False
    assignmentDone: Optional[bool] = False
    attemptsCount: Optional[int] = 1

class AnalyzeRequest(BaseModel):
    moduleId: str
    latestAttempt: AttemptInput
    historicalAttempts: Optional[List[AttemptInput]] = []

def compute_bkt(p_known: float, correct: bool, p_learn: float = 0.22, p_guess: float = 0.25, p_slip: float = 0.10) -> float:
    """Standard Bayesian Knowledge Tracing update"""
    if correct:
        numerator = p_known * (1.0 - p_slip)
        denominator = numerator + (1.0 - p_known) * p_guess
    else:
        numerator = p_known * p_slip
        denominator = numerator + (1.0 - p_known) * (1.0 - p_guess)

    p_posterior = numerator / max(1e-6, denominator)
    # Learning step
    p_updated = p_posterior + (1.0 - p_posterior) * p_learn
    return round(min(0.99, max(0.01, p_updated)), 4)

@app.get("/health")
def health():
    return {"status": "healthy", "service": "LearnPulse ML Engine", "model_version": MODEL_CONFIG.get("version", "1.0.0")}

@app.post("/analyze")
def analyze(req: AnalyzeRequest):
    latest = req.latestAttempt
    b = latest.breakdown or {}
    
    # Feature extraction
    mcq_easy_pct = b.get("mcqEasy", {}).get("scorePercentage", latest.score)
    mcq_inter_pct = b.get("mcqIntermediate", {}).get("scorePercentage", latest.score)
    mcq_diff_pct = b.get("mcqDifficult", {}).get("scorePercentage", latest.score)
    coding_rate = b.get("codingEasy", {}).get("scorePercentage", 50.0) * 0.5 + b.get("codingIntermediate", {}).get("scorePercentage", 50.0) * 0.5
    
    times = latest.timePerQuestion or []
    avg_sec = (sum(times) / len(times)) if times else 25.0

    # 1. Logistic Regression Pass Probability
    lr = MODEL_CONFIG.get("logistic_regression", {})
    coefs = lr.get("coefficients", [0.0185, 0.0242, 0.0381, 0.0315, 0.0120, -0.1850, 0.4520, 0.5210])
    intercept = lr.get("intercept", -3.8540)
    
    features = [
        mcq_easy_pct, mcq_inter_pct, mcq_diff_pct, coding_rate,
        avg_sec, float(latest.attemptsCount or 1),
        1.0 if latest.lectureWatched else 0.0,
        1.0 if latest.assignmentDone else 0.0
    ]

    logit = intercept + sum(w * x for w, x in zip(coefs, features))
    pass_prob = round(1.0 / (1.0 + math.exp(-max(-20, min(20, logit)))), 3)

    # 2. Nearest Centroid Archetype
    km = MODEL_CONFIG.get("kmeans_archetypes", {}).get("archetypes", {})
    current_vec = [avg_sec, latest.score, coding_rate, mcq_diff_pct]

    best_archetype = "Steady Climber"
    min_dist = float("inf")
    for name, data in km.items():
        centroid = data.get("centroid", [25.0, 75.0, 75.0, 65.0])
        dist = sum((a - b)**2 for a, b in zip(current_vec, centroid))
        if dist < min_dist:
            min_dist = dist
            best_archetype = name

    # 3. Bayesian Knowledge Tracing for concepts
    concepts = latest.conceptMastery or []
    bkt_results = []
    for c in concepts:
        raw_m = c.get("mastery", 50.0) / 100.0
        # simulate 2 observations
        p1 = compute_bkt(0.25, raw_m >= 0.75)
        p2 = compute_bkt(p1, raw_m >= 0.75)
        bkt_results.append({
            "name": c.get("name", "Concept"),
            "rawMastery": c.get("mastery", 50.0),
            "bktProbability": round(p2 * 100, 1),
            "status": "mastered" if p2 >= 0.75 else "needs_practice"
        })

    # Weakest concepts
    weakest = [c["name"] for c in bkt_results if c["bktProbability"] < 75.0]

    # 4. Retention Decay Forecast: R(t) = exp(-t / S)
    # S (stability days) scales with score and pass status
    base_stability = 7.0 if latest.passed else 2.5
    stability = round(base_stability * (latest.score / 75.0), 1)
    retention_forecast = {
        "stabilityDays": stability,
        "halfLifeDays": round(stability * 0.693, 1),
        "retentionAtDay3": round(math.exp(-3.0 / max(0.5, stability)) * 100, 1),
        "retentionAtDay7": round(math.exp(-7.0 / max(0.5, stability)) * 100, 1),
        "retentionAtDay14": round(math.exp(-14.0 / max(0.5, stability)) * 100, 1),
        "recommendedReviewDay": max(1, round(stability * 0.35))
    }

    # Predicted next score
    pred_score = min(100.0, max(20.0, round(latest.score * 0.75 + (15.0 if latest.passed else 5.0), 1)))

    return {
        "source": "python-service",
        "passProbability": pass_prob,
        "archetype": best_archetype,
        "archetypeDetails": km.get(best_archetype, {}),
        "bktConcepts": bkt_results,
        "weakestConcepts": weakest,
        "predictedScore": pred_score,
        "retentionForecast": retention_forecast,
        "recommendedNextAction": "Advance to next module" if latest.passed else "Complete 3-Day adaptive recovery roadmap"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("service:app", host="0.0.0.0", port=8000, reload=True)
