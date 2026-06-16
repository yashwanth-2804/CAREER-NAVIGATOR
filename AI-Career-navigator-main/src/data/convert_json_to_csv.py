import json
import pandas as pd

# Load JSON dataset from public folder
with open('public/career_dataset.json', 'r') as f:
    careers = json.load(f)

# Collect all unique interests and skills
unique_features = set()
for career in careers:
    unique_features.update(career['interests_required'])
    unique_features.update(career['skills_required'])

unique_features = sorted(list(unique_features))  # sort for consistent column order

# Prepare rows
rows = []
for career in careers:
    row = {}
    for feature in unique_features:
        # 1 if feature is in career's skills or interests, else 0
        row[feature] = int(feature in career['skills_required'] or feature in career['interests_required'])
    row['career_name'] = career['career_name']
    rows.append(row)

# Create DataFrame
df = pd.DataFrame(rows)

# Save CSV in src/app/data/
df.to_csv('src/app/data/career_training_dataset.csv', index=False)
print("CSV file created at src/app/data/career_training_dataset.csv")
