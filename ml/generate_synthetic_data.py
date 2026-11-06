"""
Generate Synthetic Student Attempts for LearnPulse ML Models
Generates 5,000 synthetic attempts with realistic multi-difficulty features
and next-module pass/fail ground truth.
Note: In accordance with platform design, all training data is synthetic until
sufficient real student attempts accumulate in the platform.
"""
import random
import csv
import math

def generate():
    random.seed(42)
    rows = []
    
    for i in range(5000):
        # Student profile archetype bias
        archetype = random.choices(['sprinter', 'deep_diver', 'steady', 'guesser'], weights=[0.25, 0.25, 0.35, 0.15])[0]
        
        if archetype == 'sprinter':
            avg_sec = random.uniform(10, 18)
            mcq_easy = random.uniform(80, 100)
            mcq_inter = random.uniform(70, 95)
            mcq_diff = random.uniform(50, 80)
            coding_rate = random.uniform(65, 90)
            attempts = random.randint(1, 3)
            lecture = 1 if random.random() > 0.3 else 0
            assignment = 1 if random.random() > 0.4 else 0
        elif archetype == 'deep_diver':
            avg_sec = random.uniform(35, 65)
            mcq_easy = random.uniform(90, 100)
            mcq_inter = random.uniform(85, 100)
            mcq_diff = random.uniform(75, 100)
            coding_rate = random.uniform(85, 100)
            attempts = random.randint(1, 2)
            lecture = 1
            assignment = 1
        elif archetype == 'steady':
            avg_sec = random.uniform(22, 38)
            mcq_easy = random.uniform(75, 95)
            mcq_inter = random.uniform(70, 90)
            mcq_diff = random.uniform(60, 85)
            coding_rate = random.uniform(70, 90)
            attempts = random.randint(1, 4)
            lecture = 1 if random.random() > 0.2 else 0
            assignment = 1 if random.random() > 0.25 else 0
        else: # guesser
            avg_sec = random.uniform(4, 12)
            mcq_easy = random.uniform(40, 70)
            mcq_inter = random.uniform(30, 60)
            mcq_diff = random.uniform(15, 45)
            coding_rate = random.uniform(10, 45)
            attempts = random.randint(1, 5)
            lecture = 1 if random.random() > 0.7 else 0
            assignment = 1 if random.random() > 0.8 else 0

        # Calculate weighted composite score
        overall_score = (mcq_easy * 0.25) + (mcq_inter * 0.25) + (mcq_diff * 0.20) + (coding_rate * 0.30)
        
        # Ground truth label for passing next module (probabilistic based on mastery and diligence)
        logit = (
            (mcq_easy - 75) * 0.03 +
            (mcq_inter - 75) * 0.04 +
            (mcq_diff - 70) * 0.05 +
            (coding_rate - 70) * 0.05 +
            (15 if lecture == 1 else -10) +
            (20 if assignment == 1 else -15) -
            (attempts - 1) * 8
        )
        prob = 1.0 / (1.0 + math.exp(-logit / 15.0))
        next_pass = 1 if random.random() < prob else 0

        rows.append({
            'attempt_id': f'syn_{i+1}',
            'archetype': archetype,
            'mcq_easy_pct': round(mcq_easy, 1),
            'mcq_inter_pct': round(mcq_inter, 1),
            'mcq_diff_pct': round(mcq_diff, 1),
            'coding_pass_rate': round(coding_rate, 1),
            'avg_seconds_per_q': round(avg_sec, 1),
            'attempts_count': attempts,
            'lecture_watched': lecture,
            'assignment_done': assignment,
            'overall_score': round(overall_score, 1),
            'next_module_pass': next_pass
        })

    with open('ml/synthetic_attempts.csv', 'w', newline='', encoding='utf-8') as f:
        writer = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)

    print(f"Generated {len(rows)} synthetic attempts in ml/synthetic_attempts.csv")

if __name__ == '__main__':
    generate()
