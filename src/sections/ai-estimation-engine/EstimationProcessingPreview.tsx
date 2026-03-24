import { EstimationProcessingView } from './components/EstimationProcessingView'

const processingSteps = [
  { step: 1, message: 'Generating feature estimates...', progress: 15 },
  { step: 2, message: 'Recommending team composition...', progress: 30 },
  { step: 3, message: 'Assessing risks...', progress: 50 },
  { step: 4, message: 'Finding comparable projects...', progress: 65 },
  { step: 5, message: 'Surfacing clarification questions...', progress: 80 },
  { step: 6, message: 'Calculating project summary...', progress: 100 },
]

export default function EstimationProcessingPreview() {
  return <EstimationProcessingView steps={processingSteps} />
}
