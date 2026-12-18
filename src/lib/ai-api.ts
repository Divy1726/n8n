import type { CareerMapperResult, InterviewResult, SkillPredictionResult } from '@/types';
import { getCareerMapping, getSkillForecast, getInterviewQuestions } from './ai';

export async function createCareerMap(input: {skills:string[];level:string}): Promise<CareerMapperResult> {
  const plan = getCareerMapping({...input, experience:input.level, interest:''});
  return {...plan, requiredSkills:plan.recommendedSkills, timeline:'Self-paced practice'};
}
export async function createSkillPrediction(input:{skills:string[]; target:string}):Promise<SkillPredictionResult>{
  const plan = getSkillForecast({...input,targetPath:input.target});
  return {...plan,summary:'Sample estimate based on selected skills.',nextSkills:plan.missingSkills,
    industryTrends:['Live market data is unavailable in demo mode.']};
}
export async function createInterviewSession(input:{role:string;difficulty:string}):Promise<InterviewResult>{
  const questions=getInterviewQuestions({...input,modality:'Mixed'});
  return {...input,overview:'Local practice question bank',tips:['Use examples from your projects.'],
    questions:questions.map(question=>({question,answer:'Practice explaining your approach and the outcome.',tip:'Give a concrete example.'}))};
}
