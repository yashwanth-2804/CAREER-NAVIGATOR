// Simple content-based filtering for career recommendations
export function recommendCareers(
  userSkills: string[], 
  userInterests: string[], 
  careerData: any[]
): any[] {
  const scoredCareers = careerData.map(career => {
    let score = 0;
    
    // Skill matching
    userSkills.forEach(skill => {
      if (career.skills_required.map((s: string) => s.toLowerCase()).includes(skill.toLowerCase())) {
        score += 2;
      }
    });
    
    // Interest matching
    userInterests.forEach(interest => {
      if (career.interests_required.map((i: string) => i.toLowerCase()).includes(interest.toLowerCase())) {
        score += 1;
      }
    });
    
    return { ...career, score };
  });
  
  // Sort by score descending and return top 3
  return scoredCareers
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}